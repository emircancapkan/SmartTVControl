import type { ConnectionState, TVDevice } from '@/types';
import { LG_APP_IDS, LG_BUTTONS, type RemoteKey } from '../keys';
import type { ConnectResult, TVAdapter } from './types';

const PAIRING_TIMEOUT_MS = 60_000;

const MANIFEST = {
  manifestVersion: 1,
  appVersion: '1.1',
  permissions: [
    'LAUNCH', 'LAUNCH_WEBAPP', 'APP_TO_APP', 'CLOSE', 'TEST_OPEN', 'TEST_PROTECTED',
    'CONTROL_AUDIO', 'CONTROL_DISPLAY', 'CONTROL_INPUT_JOYSTICK', 'CONTROL_INPUT_MEDIA_RECORDING',
    'CONTROL_INPUT_MEDIA_PLAYBACK', 'CONTROL_INPUT_TV', 'CONTROL_POWER', 'READ_APP_STATUS',
    'READ_CURRENT_CHANNEL', 'READ_INPUT_DEVICE_LIST', 'READ_NETWORK_STATE', 'READ_RUNNING_APPS',
    'READ_TV_CHANNEL_LIST', 'WRITE_NOTIFICATION_TOAST', 'READ_POWER_STATE', 'READ_COUNTRY_INFO',
    'CONTROL_INPUT_TEXT', 'CONTROL_MOUSE_AND_KEYBOARD', 'READ_INSTALLED_APPS',
  ],
};

type Pending = { resolve: (payload: any) => void; reject: (e: Error) => void };

export class LgWebOsAdapter implements TVAdapter {
  readonly platform = 'lg_webos' as const;
  private state: ConnectionState = 'idle';
  private main: WebSocket | null = null;
  private pointer: WebSocket | null = null;
  private pending = new Map<string, Pending>();
  private seq = 0;

  getConnectionState() {
    return this.state;
  }

  /** ws://:3000 is tried first (works in release builds with cleartext enabled);
   *  wss://:3001 is the fallback for newer webOS, but RN rejects the TV's
   *  self-signed certificate on Android, so it only works on iOS dev setups. */
  async connect(device: TVDevice, onPrompt?: () => void): Promise<ConnectResult> {
    if (!device.ipAddress) throw new Error('TV IP adresi yok.');
    this.disconnect();
    this.state = 'connecting';

    const candidates = [
      { url: `ws://${device.ipAddress}:3000`, port: 3000 },
      { url: `wss://${device.ipAddress}:3001`, port: 3001 },
    ];

    let lastError: Error = new Error('LG TV bağlantısı kurulamadı.');
    for (const c of candidates) {
      try {
        const token = await this.openAndRegister(c.url, device.pairingToken, onPrompt);
        this.state = 'connected';
        return { pairingToken: token, port: c.port };
      } catch (e) {
        lastError = e instanceof Error ? e : new Error(String(e));
        this.closeSockets();
      }
    }
    this.state = 'disconnected';
    throw lastError;
  }

  private openAndRegister(url: string, clientKey: string | null, onPrompt?: () => void) {
    return new Promise<string>((resolve, reject) => {
      const ws = new WebSocket(url);
      let settled = false;
      const finish = (fn: () => void) => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        fn();
      };
      const timer = setTimeout(
        () => finish(() => { ws.close(); reject(new Error('LG TV eşleştirme zaman aşımına uğradı.')); }),
        PAIRING_TIMEOUT_MS
      );

      ws.onopen = () => {
        ws.send(JSON.stringify({
          type: 'register',
          id: 'register_0',
          payload: {
            forcePairing: false,
            pairingType: 'PROMPT',
            manifest: MANIFEST,
            ...(clientKey ? { 'client-key': clientKey } : {}),
          },
        }));
      };
      ws.onmessage = (ev) => {
        let msg: any;
        try { msg = JSON.parse(String(ev.data)); } catch { return; }
        if (msg.id === 'register_0') {
          if (msg.type === 'response' && msg.payload?.pairingType === 'PROMPT') {
            onPrompt?.(); // TV ekranında "Allow" penceresi açıldı
          } else if (msg.type === 'registered') {
            this.main = ws;
            ws.onmessage = (e) => this.handleMessage(e.data);
            ws.onclose = () => { this.state = 'disconnected'; this.rejectAll(new Error('Bağlantı kapandı.')); };
            finish(() => resolve(msg.payload['client-key']));
          } else if (msg.type === 'error') {
            finish(() => { ws.close(); reject(new Error(msg.error ?? 'LG TV eşleştirmeyi reddetti.')); });
          }
        }
      };
      ws.onerror = () => finish(() => reject(new Error(`LG TV'ye ulaşılamadı (${url}).`)));
      ws.onclose = () => finish(() => reject(new Error(`LG TV bağlantıyı kapattı (${url}).`)));
    });
  }

  private handleMessage(raw: unknown) {
    let msg: any;
    try { msg = JSON.parse(String(raw)); } catch { return; }
    const p = this.pending.get(msg.id);
    if (!p) return;
    this.pending.delete(msg.id);
    if (msg.type === 'error') p.reject(new Error(msg.error ?? 'LG hata'));
    else p.resolve(msg.payload);
  }

  private rejectAll(e: Error) {
    this.pending.forEach((p) => p.reject(e));
    this.pending.clear();
  }

  private request(uri: string, payload?: object): Promise<any> {
    return new Promise((resolve, reject) => {
      if (!this.main || this.main.readyState !== 1) return reject(new Error('LG TV bağlı değil.'));
      const id = `req_${++this.seq}`;
      this.pending.set(id, { resolve, reject });
      this.main.send(JSON.stringify({ type: 'request', id, uri, payload }));
      setTimeout(() => {
        if (this.pending.delete(id)) reject(new Error('LG TV yanıt vermedi.'));
      }, 8000);
    });
  }

  private async ensurePointer(): Promise<WebSocket> {
    if (this.pointer && this.pointer.readyState === 1) return this.pointer;
    const { socketPath } = await this.request('ssap://com.webos.service.networkinput/getPointerInputSocket');
    return new Promise((resolve, reject) => {
      const ws = new WebSocket(socketPath);
      ws.onopen = () => { this.pointer = ws; resolve(ws); };
      ws.onerror = () => reject(new Error('LG pointer soketi açılamadı.'));
      ws.onclose = () => { if (this.pointer === ws) this.pointer = null; };
    });
  }

  async sendKey(key: RemoteKey) {
    switch (key) {
      case 'vol_up': await this.request('ssap://audio/volumeUp'); return;
      case 'vol_down': await this.request('ssap://audio/volumeDown'); return;
      case 'mute': {
        const { mute } = await this.request('ssap://audio/getMute').catch(() => ({ mute: false }));
        await this.request('ssap://audio/setMute', { mute: !mute });
        return;
      }
      case 'power': await this.request('ssap://system/turnOff'); return;
    }
    const button = LG_BUTTONS[key];
    if (!button) throw new Error(`LG için desteklenmeyen tuş: ${key}`);
    const ws = await this.ensurePointer();
    ws.send(`type:button\nname:${button}\n\n`);
  }

  async launchApp(appId: string) {
    await this.request('ssap://system.launcher/launch', { id: LG_APP_IDS[appId] ?? appId });
  }

  private closeSockets() {
    this.main?.close(); this.pointer?.close();
    this.main = null; this.pointer = null;
  }

  disconnect() {
    this.closeSockets();
    this.rejectAll(new Error('Bağlantı kesildi.'));
    this.state = 'disconnected';
  }
}
