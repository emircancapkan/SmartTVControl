import { router } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { Plus, Tv } from 'lucide-react-native';
import { StyleSheet, View } from 'react-native';
import { useState, useMemo } from 'react';

import { DeviceListItem } from '@/components/devices/DeviceListItem';
import { DeleteConfirmDialog } from '@/components/devices/DeleteConfirmDialog';
import { RenameDialog } from '@/components/devices/RenameDialog';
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
  const renameDevice = useDeviceStore((state) => state.renameDevice);
  const refreshShortcuts = useDeviceStore((state) => state.refreshShortcuts);
  const selectedDeviceId = useAppStore((state) => state.selectedDeviceId);
  const setSelectedDeviceId = useAppStore((state) => state.setSelectedDeviceId);

  const [renameVisible, setRenameVisible] = useState(false);
  const [deleteVisible, setDeleteVisible] = useState(false);
  const [renameDeviceId, setRenameDeviceId] = useState<string | null>(null);
  const [deleteDeviceId, setDeleteDeviceId] = useState<string | null>(null);

  const renameTarget = useMemo(
    () => (renameDeviceId ? devices.find((d) => d.id === renameDeviceId) ?? null : null),
    [devices, renameDeviceId]
  );
  const deleteTarget = useMemo(
    () => (deleteDeviceId ? devices.find((d) => d.id === deleteDeviceId) ?? null : null),
    [devices, deleteDeviceId]
  );

  const handleSelectDevice = async (deviceId: string) => {
    setSelectedDeviceId(deviceId);
    await refreshShortcuts(deviceId, db);
    router.push('/(tabs)/remote');
  };

  const handleRename = async (name: string) => {
    if (!renameDeviceId) {
      return;
    }
    setRenameVisible(false);
    setRenameDeviceId(null);
    await renameDevice(renameDeviceId, name, db);
  };

  const handleDelete = async () => {
    if (!deleteDeviceId) {
      return;
    }
    setDeleteVisible(false);
    setDeleteDeviceId(null);
    await removeDevice(deleteDeviceId, db);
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
            Device storage is backed by local SQLite.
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
              onRename={(id, currentName) => {
                setRenameDeviceId(id);
                setRenameVisible(true);
              }}
              onDelete={(id) => {
                setDeleteDeviceId(id);
                setDeleteVisible(true);
              }}
            />
          ))}
        </View>
      )}

      {renameTarget && (
        <RenameDialog
          visible={renameVisible}
          device={renameTarget}
          onCancel={() => {
            setRenameVisible(false);
            setRenameDeviceId(null);
          }}
          onSave={handleRename}
        />
      )}
      <DeleteConfirmDialog
        visible={deleteVisible}
        deviceName={deleteTarget ? deleteTarget.name : 'this TV'}
        onCancel={() => {
          setDeleteVisible(false);
          setDeleteDeviceId(null);
        }}
        onDelete={handleDelete}
      />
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
