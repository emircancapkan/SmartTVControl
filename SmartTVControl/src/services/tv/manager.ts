import type { TVDevice, TVPlatform } from '@/types';
import { LgWebOsAdapter } from './adapters/lg';
import { SamsungTizenAdapter } from './adapters/samsung';
import type { ConnectResult, TVAdapter } from './adapters/types';
import type { RemoteKey } from './keys';

export class UnsupportedPlatformError extends Error {}

function createAdapter(platform: TVPlatform): TVAdapter {
  switch (platform) {
    case 'lg_webos': return new LgWebOsAdapter();
    case 'samsung_tizen': return new SamsungTizenAdapter();
    case 'android_tv':
      throw new UnsupportedPlatformError(
        'Android TV Remote v2 (TLS + eşleştirme kodu) henüz uygulanmadı.'
      );
    default:
      throw new UnsupportedPlatformError('Bu platform için Wi-Fi bağlantısı yok.');
  }
}

let active: { deviceId: string; adapter: TVAdapter } | null = null;

export const tvManager = {
  async connect(device: TVDevice, onPrompt?: () => void): Promise<ConnectResult> {
    if (active && active.deviceId !== device.id) active.adapter.disconnect();
    const adapter = createAdapter(device.platform);
    active = { deviceId: device.id, adapter };
    return adapter.connect(device, onPrompt);
  },

  /** Reconnect silently with the stored token if needed. */
  async ensureConnected(device: TVDevice): Promise<void> {
    if (active?.deviceId === device.id && active.adapter.getConnectionState() === 'connected') return;
    await this.connect(device);
  },

  async sendKey(device: TVDevice, key: RemoteKey) {
    await this.ensureConnected(device);
    await active!.adapter.sendKey(key);
  },

  async launchApp(device: TVDevice, appId: string) {
    await this.ensureConnected(device);
    await active!.adapter.launchApp(appId);
  },

  disconnect() {
    active?.adapter.disconnect();
    active = null;
  },
};
