import type { SQLiteDatabase } from 'expo-sqlite';

import { createId } from '@/utils/id';
import type { CreateTVDeviceInput, TVDevice } from '@/types';
import { mapDeviceRow, type TVDeviceRow } from '../schema';

export const deviceRepository = {
  async getAll(db: SQLiteDatabase): Promise<TVDevice[]> {
    const rows = await db.getAllAsync<TVDeviceRow>(
      'SELECT * FROM devices ORDER BY is_favorite DESC, updated_at DESC;'
    );
    return rows.map(mapDeviceRow);
  },

  async getById(db: SQLiteDatabase, id: string): Promise<TVDevice | null> {
    const row = await db.getFirstAsync<TVDeviceRow>(
      'SELECT * FROM devices WHERE id = ?;',
      [id]
    );
    return row ? mapDeviceRow(row) : null;
  },

  async upsert(db: SQLiteDatabase, input: CreateTVDeviceInput): Promise<TVDevice> {
    const now = Date.now();
    const id = input.id ?? createId('tv');
    const existing = await this.getById(db, id);
    const createdAt = existing?.createdAt ?? now;

    await db.runAsync(
      `INSERT INTO devices (
        id, name, brand, model, room, platform, connection_type,
        ip_address, port, mac_address, pairing_token, ir_profile_id,
        is_favorite, last_connected_at, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      ON CONFLICT(id) DO UPDATE SET
        name = excluded.name,
        brand = excluded.brand,
        model = excluded.model,
        room = excluded.room,
        platform = excluded.platform,
        connection_type = excluded.connection_type,
        ip_address = excluded.ip_address,
        port = excluded.port,
        mac_address = excluded.mac_address,
        pairing_token = excluded.pairing_token,
        ir_profile_id = excluded.ir_profile_id,
        is_favorite = excluded.is_favorite,
        updated_at = excluded.updated_at;`,
      [
        id,
        input.name.trim(),
        input.brand.trim(),
        input.model ?? null,
        input.room ?? null,
        input.platform,
        input.connectionType,
        input.ipAddress ?? null,
        input.port ?? null,
        input.macAddress ?? null,
        input.pairingToken ?? null,
        input.irProfileId ?? null,
        input.isFavorite ? 1 : 0,
        existing?.lastConnectedAt ?? null,
        createdAt,
        now,
      ]
    );

    const saved = await this.getById(db, id);
    if (!saved) {
      throw new Error('Failed to load persisted device record.');
    }
    return saved;
  },

  async deleteById(db: SQLiteDatabase, id: string): Promise<void> {
    await db.runAsync('DELETE FROM devices WHERE id = ?;', [id]);
  },

  async setFavorite(
    db: SQLiteDatabase,
    id: string,
    isFavorite: boolean
  ): Promise<void> {
    await db.runAsync(
      'UPDATE devices SET is_favorite = ?, updated_at = ? WHERE id = ?;',
      [isFavorite ? 1 : 0, Date.now(), id]
    );
  },

  async touchLastConnected(
    db: SQLiteDatabase,
    id: string,
    timestamp = Date.now()
  ): Promise<void> {
    await db.runAsync(
      'UPDATE devices SET last_connected_at = ?, updated_at = ? WHERE id = ?;',
      [timestamp, timestamp, id]
    );
  },
};
