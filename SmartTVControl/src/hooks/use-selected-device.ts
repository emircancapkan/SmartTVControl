import { useMemo } from 'react';

import { useAppStore, useDeviceStore } from '@/stores';
import type { TVDevice } from '@/types';

export function useSelectedDevice(): TVDevice | null {
  const devices = useDeviceStore((state) => state.devices);
  const selectedDeviceId = useAppStore((state) => state.selectedDeviceId);

  return useMemo(() => {
    if (devices.length === 0) {
      return null;
    }
    if (!selectedDeviceId) {
      return devices[0] ?? null;
    }
    return devices.find((device) => device.id === selectedDeviceId) ?? devices[0] ?? null;
  }, [devices, selectedDeviceId]);
}
