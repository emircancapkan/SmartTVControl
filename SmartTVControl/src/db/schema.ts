import type { AppShortcut, ConnectionType, TVDevice, TVPlatform } from '@/types';

export const DATABASE_NAME = 'remora.db';
export const DATABASE_VERSION = 2;

export interface TVDeviceRow {
  id: string;
  name: string;
  brand: string;
  model: string | null;
  room: string | null;
  platform: string;
  connection_type: string;
  ip_address: string | null;
  port: number | null;
  mac_address: string | null;
  pairing_token: string | null;
  ir_profile_id: string | null;
  is_favorite: number;
  last_connected_at: number | null;
  created_at: number;
  updated_at: number;
}

export interface AppShortcutRow {
  id: string;
  device_id: string | null;
  label: string;
  app_id: string;
  icon_key: string;
  accent_color: string;
  sort_order: number;
  is_visible: number;
  created_at: number;
}

export const SCHEMA_V1_SQL = `
CREATE TABLE IF NOT EXISTS devices (
  id TEXT PRIMARY KEY NOT NULL,
  name TEXT NOT NULL,
  brand TEXT NOT NULL,
  platform TEXT NOT NULL,
  connection_type TEXT NOT NULL,
  ip_address TEXT,
  port INTEGER,
  mac_address TEXT,
  pairing_token TEXT,
  ir_profile_id TEXT,
  is_favorite INTEGER NOT NULL DEFAULT 0,
  last_connected_at INTEGER,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_devices_updated_at
  ON devices (updated_at DESC);

CREATE TABLE IF NOT EXISTS app_shortcuts (
  id TEXT PRIMARY KEY NOT NULL,
  device_id TEXT,
  label TEXT NOT NULL,
  app_id TEXT NOT NULL,
  icon_key TEXT NOT NULL,
  accent_color TEXT NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_visible INTEGER NOT NULL DEFAULT 1,
  created_at INTEGER NOT NULL,
  FOREIGN KEY (device_id) REFERENCES devices (id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_app_shortcuts_order
  ON app_shortcuts (device_id, sort_order ASC);

CREATE TABLE IF NOT EXISTS device_preferences (
  device_id TEXT PRIMARY KEY NOT NULL,
  navigation_mode TEXT NOT NULL DEFAULT 'dpad',
  last_volume_muted INTEGER NOT NULL DEFAULT 0,
  updated_at INTEGER NOT NULL,
  FOREIGN KEY (device_id) REFERENCES devices (id) ON DELETE CASCADE
);
`;

export function mapDeviceRow(row: TVDeviceRow): TVDevice {
  return {
    id: row.id,
    name: row.name,
    brand: row.brand,
    model: row.model ?? null,
    room: row.room ?? null,
    platform: row.platform as TVPlatform,
    connectionType: row.connection_type as ConnectionType,
    ipAddress: row.ip_address,
    port: row.port,
    macAddress: row.mac_address,
    pairingToken: row.pairing_token,
    irProfileId: row.ir_profile_id,
    isFavorite: row.is_favorite === 1,
    lastConnectedAt: row.last_connected_at,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export function mapShortcutRow(row: AppShortcutRow): AppShortcut {
  return {
    id: row.id,
    deviceId: row.device_id,
    label: row.label,
    appId: row.app_id,
    iconKey: row.icon_key,
    accentColor: row.accent_color,
    sortOrder: row.sort_order,
    isVisible: row.is_visible === 1,
    createdAt: row.created_at,
  };
}
