import type { ConnectionState, TVDevice } from '@/types';
import type { RemoteKey } from '../keys';

export interface ConnectResult {
  /** Token / client-key that must be persisted for silent reconnects. */
  pairingToken: string | null;
  /** Port that actually worked (e.g. 8001 vs 8002, 3000 vs 3001). */
  port: number;
}

export interface TVAdapter {
  readonly platform: TVDevice['platform'];
  getConnectionState(): ConnectionState;
  /** Resolves once the TV accepted the pairing prompt. */
  connect(device: TVDevice, onPrompt?: () => void): Promise<ConnectResult>;
  disconnect(): void;
  sendKey(key: RemoteKey): Promise<void>;
  launchApp(appId: string): Promise<void>;
}
