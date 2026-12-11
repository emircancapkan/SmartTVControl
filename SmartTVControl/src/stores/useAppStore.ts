import { create } from 'zustand';
import { persist } from 'zustand/middleware';

import type { RemoteNavigationMode } from '@/types';
import { appPersistStorage } from './storage';

export interface AppPreferencesState {
  hasHydrated: boolean;
  hasCompletedOnboarding: boolean;
  selectedDeviceId: string | null;
  hapticFeedbackEnabled: boolean;
  keepScreenAwake: boolean;
  defaultNavigationMode: RemoteNavigationMode;
  setHasHydrated: (hydrated: boolean) => void;
  completeOnboarding: () => void;
  resetOnboarding: () => void;
  setSelectedDeviceId: (deviceId: string | null) => void;
  setHapticFeedbackEnabled: (enabled: boolean) => void;
  setKeepScreenAwake: (enabled: boolean) => void;
  setDefaultNavigationMode: (mode: RemoteNavigationMode) => void;
}

export const useAppStore = create<AppPreferencesState>()(
  persist(
    (set) => ({
      hasHydrated: false,
      hasCompletedOnboarding: false,
      selectedDeviceId: null,
      hapticFeedbackEnabled: true,
      keepScreenAwake: true,
      defaultNavigationMode: 'dpad',
      setHasHydrated: (hasHydrated) => set({ hasHydrated }),
      completeOnboarding: () => set({ hasCompletedOnboarding: true }),
      resetOnboarding: () => set({ hasCompletedOnboarding: false }),
      setSelectedDeviceId: (selectedDeviceId) => set({ selectedDeviceId }),
      setHapticFeedbackEnabled: (hapticFeedbackEnabled) =>
        set({ hapticFeedbackEnabled }),
      setKeepScreenAwake: (keepScreenAwake) => set({ keepScreenAwake }),
      setDefaultNavigationMode: (defaultNavigationMode) =>
        set({ defaultNavigationMode }),
    }),
    {
      name: 'remora-app-preferences',
      storage: appPersistStorage,
      partialize: (state) => ({
        hasCompletedOnboarding: state.hasCompletedOnboarding,
        selectedDeviceId: state.selectedDeviceId,
        hapticFeedbackEnabled: state.hapticFeedbackEnabled,
        keepScreenAwake: state.keepScreenAwake,
        defaultNavigationMode: state.defaultNavigationMode,
      }),
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    }
  )
);
