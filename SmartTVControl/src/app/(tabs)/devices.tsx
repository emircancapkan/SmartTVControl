import { router } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { Plus, Tv } from 'lucide-react-native';
import { StyleSheet, View } from 'react-native';

import { DeviceListItem } from '@/components/devices/DeviceListItem';
import {
  AppHeader,
  AppText,
  EmptyStateCard,
  IconButton,
  ScreenContainer,
} from '@/components/ui';
import { RemoraColors, Spacing } from '@/constants/theme';
import { useAppStore, useDeviceStore } from '@/stores';

export default function DevicesTabScreen() {
  const db = useSQLiteContext();
  const devices = useDeviceStore((state) => state.devices);
  const toggleFavorite = useDeviceStore((state) => state.toggleFavorite);
  const removeDevice = useDeviceStore((state) => state.removeDevice);
  const refreshShortcuts = useDeviceStore((state) => state.refreshShortcuts);
  const selectedDeviceId = useAppStore((state) => state.selectedDeviceId);
  const setSelectedDeviceId = useAppStore((state) => state.setSelectedDeviceId);

  const handleSelectDevice = async (deviceId: string) => {
    setSelectedDeviceId(deviceId);
    await refreshShortcuts(deviceId, db);
    router.push('/(tabs)/remote');
  };

  return (
    <ScreenContainer scrollable includeBottomTabInset>
      <AppHeader
        overline="TELEVISIONS"
        title="My TVs"
        subtitle="Manage all your televisions in one place"
        rightAccessory={
          <IconButton
            icon={<Plus size={20} color={RemoraColors.textPrimary} />}
            onPress={() => router.push('/add-tv')}
            accessibilityLabel="Add TV"
            variant="elevated"
            size={40}
          />
        }
      />

      {devices.length === 0 ? (
        <View style={styles.emptyWrap}>
          <EmptyStateCard
            icon={<Tv size={24} color={RemoraColors.textSecondary} />}
            title="No TVs yet"
            description="Pair your TV in seconds and it will appear here, ready to control."
            actionLabel="Add TV"
            onActionPress={() => router.push('/add-tv')}
            fullWidthButton={false}
          />
          <AppText variant="caption" tone="secondary" style={styles.footnote}>
            Device storage is backed by local SQLite. TV pairing and live control
            adapters will be connected in the next phase.
          </AppText>
        </View>
      ) : (
        <View style={styles.list}>
          {devices.map((device) => (
            <DeviceListItem
              key={device.id}
              device={device}
              isSelected={
                selectedDeviceId === device.id ||
                (selectedDeviceId === null && devices[0]?.id === device.id)
              }
              onSelect={(item) => {
                void handleSelectDevice(item.id);
              }}
              onToggleFavorite={(id) => {
                void toggleFavorite(id, db);
              }}
              onDelete={(id) => {
                void removeDevice(id, db);
              }}
            />
          ))}
        </View>
      )}
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  emptyWrap: {
    gap: Spacing.three,
  },
  footnote: {
    textAlign: 'center',
    paddingHorizontal: Spacing.three,
  },
  list: {
    gap: Spacing.sm,
  },
});
