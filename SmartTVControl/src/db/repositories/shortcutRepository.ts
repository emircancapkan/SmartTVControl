import type { SQLiteDatabase } from 'expo-sqlite';

import { DEFAULT_APP_SHORTCUTS } from '@/constants/platforms';
import type { AppShortcut, CreateAppShortcutInput } from '@/types';
import { createId } from '@/utils/id';
import { mapShortcutRow, type AppShortcutRow } from '../schema';

interface CountRow {
  total: number;
}

export const shortcutRepository = {
  async getAll(
    db: SQLiteDatabase,
    deviceId?: string | null
  ): Promise<AppShortcut[]> {
    if (deviceId) {
      const deviceRows = await db.getAllAsync<AppShortcutRow>(
        'SELECT * FROM app_shortcuts WHERE device_id = ? AND is_visible = 1 ORDER BY sort_order ASC;',
        [deviceId]
      );
      if (deviceRows.length > 0) {
        return deviceRows.map(mapShortcutRow);
      }
    }

    const defaultRows = await db.getAllAsync<AppShortcutRow>(
      'SELECT * FROM app_shortcuts WHERE device_id IS NULL AND is_visible = 1 ORDER BY sort_order ASC;'
    );
    return defaultRows.map(mapShortcutRow);
  },

  async seedDefaultsIfEmpty(db: SQLiteDatabase): Promise<void> {
    const countRow = await db.getFirstAsync<CountRow>(
      'SELECT COUNT(*) AS total FROM app_shortcuts WHERE device_id IS NULL;'
    );
    if ((countRow?.total ?? 0) > 0) {
      return;
    }

    const now = Date.now();
    await db.withTransactionAsync(async () => {
      for (const shortcut of DEFAULT_APP_SHORTCUTS) {
        await db.runAsync(
          `INSERT INTO app_shortcuts (
            id, device_id, label, app_id, icon_key, accent_color, sort_order, is_visible, created_at
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?);`,
          [
            shortcut.id ?? createId('shortcut'),
            shortcut.deviceId ?? null,
            shortcut.label,
            shortcut.appId,
            shortcut.iconKey,
            shortcut.accentColor,
            shortcut.sortOrder,
            shortcut.isVisible === false ? 0 : 1,
            now,
          ]
        );
      }
    });
  },

  async upsert(
    db: SQLiteDatabase,
    input: CreateAppShortcutInput
  ): Promise<AppShortcut> {
    const id = input.id ?? createId('shortcut');
    const now = Date.now();

    await db.runAsync(
      `INSERT INTO app_shortcuts (
        id, device_id, label, app_id, icon_key, accent_color, sort_order, is_visible, created_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
      ON CONFLICT(id) DO UPDATE SET
        label = excluded.label,
        app_id = excluded.app_id,
        icon_key = excluded.icon_key,
        accent_color = excluded.accent_color,
        sort_order = excluded.sort_order,
        is_visible = excluded.is_visible;`,
      [
        id,
        input.deviceId ?? null,
        input.label,
        input.appId,
        input.iconKey,
        input.accentColor,
        input.sortOrder,
        input.isVisible === false ? 0 : 1,
        now,
      ]
    );

    const row = await db.getFirstAsync<AppShortcutRow>(
      'SELECT * FROM app_shortcuts WHERE id = ?;',
      [id]
    );
    if (!row) {
      throw new Error('Failed to load persisted app shortcut.');
    }
    return mapShortcutRow(row);
  },

  async setVisibility(
    db: SQLiteDatabase,
    id: string,
    isVisible: boolean
  ): Promise<void> {
    await db.runAsync(
      'UPDATE app_shortcuts SET is_visible = ? WHERE id = ?;',
      [isVisible ? 1 : 0, id]
    );
  },
};
