import { create } from 'zustand';

import type { RemoteNavigationMode } from '@/types';

export interface RemoteUIState {
  navigationMode: RemoteNavigationMode;
  tvBrightnessPreview: number;
  phoneBrightnessPreview: number;
  setNavigationMode: (mode: RemoteNavigationMode) => void;
  setTvBrightnessPreview: (value: number) => void;
  setPhoneBrightnessPreview: (value: number) => void;
}

export const useRemoteUIStore = create<RemoteUIState>((set) => ({
  navigationMode: 'dpad',
  tvBrightnessPreview: 75,
  phoneBrightnessPreview: 42,
  setNavigationMode: (navigationMode) => set({ navigationMode }),
  setTvBrightnessPreview: (tvBrightnessPreview) =>
    set({ tvBrightnessPreview: Math.max(0, Math.min(100, tvBrightnessPreview)) }),
  setPhoneBrightnessPreview: (phoneBrightnessPreview) =>
    set({
      phoneBrightnessPreview: Math.max(0, Math.min(100, phoneBrightnessPreview)),
    }),
}));
