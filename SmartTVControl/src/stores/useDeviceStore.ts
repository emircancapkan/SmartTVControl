import type { SQLiteDatabase } from 'expo-sqlite';
import { create } from 'zustand';

import {
  deviceRepository,
  getDatabase,
  shortcutRepository,
} from '@/db';
import type {
  AppShortcut,
  ConnectionState,
  CreateTVDeviceInput,
  TVDevice,
} from '@/types';
import { useAppStore } from './useAppStore';

export interface DeviceStoreState {
  devices: TVDevice[];
  shortcuts: AppShortcut[];
  connectionStates: Record<string, ConnectionState>;
  isLoading: boolean;
  isInitialized: boolean;
  error: string | null;
  hydrateFromDatabase: (db?: SQLiteDatabase) => Promise<void>;
  saveDevice: (
    input: CreateTVDeviceInput,
    db?: SQLiteDatabase
  ) => Promise<TVDevice>;
  removeDevice: (id: string, db?: SQLiteDatabase) => Promise<void>;
  toggleFavorite: (id: string, db?: SQLiteDatabase) => Promise<void>;
  refreshShortcuts: (
    deviceId?: string | null,
    db?: SQLiteDatabase
  ) => Promise<void>;
  clearError: () => void;
}

export const useDeviceStore = create<DeviceStoreState>((set, get) => ({
  devices: [],
  shortcuts: [],
  connectionStates: {},
  isLoading: false,
  isInitialized: false,
  error: null,

  hydrateFromDatabase: async (providedDb) => {
    set({ isLoading: true, error: null });
    try {
      const db = providedDb ?? (await getDatabase());
      const [devices, shortcuts] = await Promise.all([
        deviceRepository.getAll(db),
        shortcutRepository.getAll(db, useAppStore.getState().selectedDeviceId),
      ]);

      const selectedId = useAppStore.getState().selectedDeviceId;
      const selectedStillExists =
        selectedId !== null && devices.some((device) => device.id === selectedId);
      if (selectedId && !selectedStillExists) {
        useAppStore.getState().setSelectedDeviceId(devices[0]?.id ?? null);
      }

      set({
        devices,
        shortcuts,
        isLoading: false,
        isInitialized: true,
      });
    } catch (error) {
      set({
        isLoading: false,
        error:
          error instanceof Error
            ? error.message
            : 'Failed to load devices from local storage.',
      });
    }
  },

  saveDevice: async (input, providedDb) => {
    set({ isLoading: true, error: null });
    try {
      const db = providedDb ?? (await getDatabase());
      const saved = await deviceRepository.upsert(db, input);
      const devices = await deviceRepository.getAll(db);
      useAppStore.getState().setSelectedDeviceId(saved.id);
      const shortcuts = await shortcutRepository.getAll(db, saved.id);

      set({
        devices,
        shortcuts,
        isLoading: false,
        isInitialized: true,
      });
      return saved;
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Failed to save TV device.';
      set({ isLoading: false, error: message });
      throw error;
    }
  },

  removeDevice: async (id, providedDb) => {
    set({ isLoading: true, error: null });
    try {
      const db = providedDb ?? (await getDatabase());
      await deviceRepository.deleteById(db, id);
      const devices = await deviceRepository.getAll(db);
      const { selectedDeviceId, setSelectedDeviceId } = useAppStore.getState();

      if (selectedDeviceId === id) {
        setSelectedDeviceId(devices[0]?.id ?? null);
      }

      const shortcuts = await shortcutRepository.getAll(
        db,
        useAppStore.getState().selectedDeviceId
      );

      set({
        devices,
        shortcuts,
        isLoading: false,
      });
    } catch (error) {
      set({
        isLoading: false,
        error:
          error instanceof Error ? error.message : 'Failed to remove device.',
      });
    }
  },

  toggleFavorite: async (id, providedDb) => {
    const target = get().devices.find((item) => item.id === id);
    if (!target) {
      return;
    }

    try {
      const db = providedDb ?? (await getDatabase());
      await deviceRepository.setFavorite(db, id, !target.isFavorite);
      const devices = await deviceRepository.getAll(db);
      set({ devices });
    } catch (error) {
      set({
        error:
          error instanceof Error
            ? error.message
            : 'Failed to update favorite status.',
      });
    }
  },

  refreshShortcuts: async (deviceId, providedDb) => {
    try {
      const db = providedDb ?? (await getDatabase());
      const shortcuts = await shortcutRepository.getAll(db, deviceId);
      set({ shortcuts });
    } catch (error) {
      set({
        error:
          error instanceof Error
            ? error.message
            : 'Failed to load app shortcuts.',
      });
    }
  },

  clearError: () => set({ error: null }),
}));
