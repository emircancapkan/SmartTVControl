export type TVPlatform =
  | 'android_tv'
  | 'samsung_tizen'
  | 'lg_webos'
  | 'infrared';

export type ConnectionType = 'wifi' | 'ir';

export type ConnectionState =
  | 'idle'
  | 'disconnected'
  | 'connecting'
  | 'connected';

export interface TVDevice {
  id: string;
  name: string;
  brand: string;
  model: string | null;
  room: string | null;
  platform: TVPlatform;
  connectionType: ConnectionType;
  ipAddress: string | null;
  port: number | null;
  macAddress: string | null;
  pairingToken: string | null;
  irProfileId: string | null;
  isFavorite: boolean;
  lastConnectedAt: number | null;
  createdAt: number;
  updatedAt: number;
}

export interface CreateTVDeviceInput {
  id?: string;
  name: string;
  brand: string;
  model?: string | null;
  room?: string | null;
  platform: TVPlatform;
  connectionType: ConnectionType;
  ipAddress?: string | null;
  port?: number | null;
  macAddress?: string | null;
  pairingToken?: string | null;
  irProfileId?: string | null;
  isFavorite?: boolean;
}

export interface DiscoveredTVPreview {
  id: string;
  name: string;
  brand: string;
  model: string;
  ipAddress: string | null;
  platform: TVPlatform;
  connectionType: ConnectionType;
  reachable: boolean;
}

export interface PlatformCatalogItem {
  platform: TVPlatform;
  categoryLabel: string;
  title: string;
  description: string;
  connectionType: ConnectionType;
  connectionBadge: string;
  defaultBrand: string;
}
