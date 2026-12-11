import type { ConnectionState, TVDevice } from '@/types';
import { SAMSUNG_APP_IDS, SAMSUNG_KEYS, type RemoteKey } from '../keys';
import type { ConnectResult, TVAdapter } from './types';

const PAIRING_TIMEOUT_MS = 60_000;

// btoa is not guaranteed in every RN runtime; tiny base64 for the app name.
function b64(input: string): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
  const bytes = unescape(encodeURIComponent(input));
  let out = '';
  for (let i = 0; i < bytes.length; i += 3) {
    const a = bytes.charCodeAt(i), b = bytes.charCodeAt(i + 1), c = bytes.charCodeAt(i + 2);
    out += chars[a >> 2] + chars[((a & 3) << 4) | (b >> 4 || 0)];
    out += isNaN(b) ? '=' : chars[((b & 15) << 2) | (c >> 6 || 0)];
    out += isNaN(c) ? '=' : chars[c & 63];
  }
  return out;
}

export class SamsungTizenAdapter implements TVAdapter {
  readonly platform = 'samsung_tizen' as const;
  private state: ConnectionState = 'idle';
  private ws: WebSocket | null = null;

  getConnectionState() {
    return this.state;
  }

  /** Order matters: 8001 (ws) works without TLS trouble in RN; 8002 (wss) is
   *  required by many 2019+ models but needs a trusted cert (see README note). */
  async connect(device: TVDevice, onPrompt?: () => void): Promise<ConnectResult> {
    if (!device.ipAddress) throw new Error('TV IP adresi yok.');
    this.disconnect();
    this.state = 'connecting';

    const name = encodeURIComponent(b64('Remora'));
    const tokenQs = device.pairingToken ? `&token=${device.pairingToken}` : '';
    const candidates = [
      { url: `ws://${device.ipAddress}:8001/api/v2/channels/samsung.remote.control?name=${name}${tokenQs}`, port: 8001 },
      { url: `wss://${device.ipAddress}:8002/api/v2/channels/samsung.remote.control?name=${name}${tokenQs}`, port: 8002 },
    ];

    let lastError: Error = new Error('Samsung TV bağlantısı kurulamadı.');
    for (const c of candidates) {
      try {
        const token = await this.open(c.url, device.pairingToken, onPrompt);
        this.state = 'connected';
        return { pairingToken: token, port: c.port };
      } catch (e) {
        lastError = e instanceof Error ? e : new Error(String(e));
        this.ws?.close();
        this.ws = null;
      }
    }
    this.state = 'disconnected';
    throw lastError;
  }

  private open(url: string, existingToken: string | null, onPrompt?: () => void) {
    return new Promise<string | null>((resolve, reject) => {
      const ws = new WebSocket(url);
      let settled = false;
      const finish = (fn: () => void) => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        fn();
      };
      const timer = setTimeout(
        () => finish(() => { ws.close(); reject(new Error('Samsung TV izin penceresi zaman aşımına uğradı.')); }),
        PAIRING_TIMEOUT_MS
      );
      // The TV shows the "Allow" prompt right after the socket opens.
      ws.onopen = () => { if (!existingToken) onPrompt?.(); };
      ws.onmessage = (ev) => {
        let msg: any;
        try { msg = JSON.parse(String(ev.data)); } catch { return; }
        if (msg.event === 'ms.channel.connect') {
          this.ws = ws;
          ws.onclose = () => { this.state = 'disconnected'; };
          finish(() => resolve(msg.data?.token ?? existingToken));
        } else if (msg.event === 'ms.channel.timeOut' || msg.event === 'ms.error') {
          finish(() => { ws.close(); reject(new Error('Samsung TV izni reddetti veya süre doldu.')); });
        }
      };
      ws.onerror = () => finish(() => reject(new Error(`Samsung TV'ye ulaşılamadı (${url.split('?')[0]}).`)));
      ws.onclose = () => finish(() => reject(new Error('Samsung TV bağlantıyı kapattı.')));
    });
  }

  private send(payload: object) {
    if (!this.ws || this.ws.readyState !== 1) throw new Error('Samsung TV bağlı değil.');
    this.ws.send(JSON.stringify(payload));
  }

  async sendKey(key: RemoteKey) {
    this.send({
      method: 'ms.remote.control',
      params: { Cmd: 'Click', DataOfCmd: SAMSUNG_KEYS[key], Option: 'false', TypeOfRemote: 'SendRemoteKey' },
    });
  }

  async launchApp(appId: string) {
    this.send({
      method: 'ms.channel.emit',
      params: {
        event: 'ed.apps.launch',
        to: 'host',
        data: { action_type: 'DEEP_LINK', appId: SAMSUNG_APP_IDS[appId] ?? appId },
      },
    });
  }

  disconnect() {
    this.ws?.close();
    this.ws = null;
    this.state = 'disconnected';
  }
}
