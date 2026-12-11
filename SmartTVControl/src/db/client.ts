import { openDatabaseAsync, type SQLiteDatabase } from 'expo-sqlite';

import { runMigrations } from './migrations';
import { shortcutRepository } from './repositories/shortcutRepository';
import { DATABASE_NAME } from './schema';

let dbInstancePromise: Promise<SQLiteDatabase> | null = null;
let initializedDatabases = new WeakSet<SQLiteDatabase>();

/**
 * Runs schema migrations and seeds baseline local configuration once per database handle.
 * Compatible with <SQLiteProvider onInit={initializeDatabase}>.
 */
export async function initializeDatabase(db: SQLiteDatabase): Promise<void> {
  if (initializedDatabases.has(db)) {
    return;
  }

  await runMigrations(db);
  await shortcutRepository.seedDefaultsIfEmpty(db);
  initializedDatabases.add(db);
}

/**
 * Returns a shared SQLite connection initialized with all migrations.
 */
export async function getDatabase(): Promise<SQLiteDatabase> {
  if (!dbInstancePromise) {
    dbInstancePromise = (async () => {
      const db = await openDatabaseAsync(DATABASE_NAME);
      await initializeDatabase(db);
      return db;
    })();
  }

  return dbInstancePromise;
}
