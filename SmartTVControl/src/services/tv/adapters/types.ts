import type { ConnectionState, TVDevice } from '@/types';

/**
 * Contract for platform-specific TV control adapters to be implemented in future phases.
 */
export interface TVAdapter {
  readonly platform: TVDevice['platform'];
  getConnectionState(deviceId: string): ConnectionState;
  connect(device: TVDevice): Promise<void>;
  disconnect(deviceId: string): Promise<void>;
}
