export type RemoteNavigationMode = 'dpad' | 'touch';

export type RemoteActionCategory =
  | 'basic'
  | 'audio'
  | 'channels'
  | 'playback';

export interface AppShortcut {
  id: string;
  deviceId: string | null;
  label: string;
  appId: string;
  iconKey: string;
  accentColor: string;
  sortOrder: number;
  isVisible: boolean;
  createdAt: number;
}

export interface CreateAppShortcutInput {
  id?: string;
  deviceId?: string | null;
  label: string;
  appId: string;
  iconKey: string;
  accentColor: string;
  sortOrder: number;
  isVisible?: boolean;
}
