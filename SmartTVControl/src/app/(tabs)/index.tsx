import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { ActiveDeviceBanner } from '@/components/home/ActiveDeviceBanner';
import { HomeTopBar } from '@/components/home/HomeTopBar';
import { QuickAppsStrip } from '@/components/home/QuickAppsStrip';
import { QuickDpadPreview } from '@/components/home/QuickDpadPreview';
import { QuickToolsGrid } from '@/components/home/QuickToolsGrid';
import { AppHeader, ScreenContainer } from '@/components/ui';
import { Spacing } from '@/constants/theme';
import { useSelectedDevice } from '@/hooks/use-selected-device';
import { useDeviceStore } from '@/stores';

export default function HomeTabScreen() {
  const selectedDevice = useSelectedDevice();
  const shortcuts = useDeviceStore((state) => state.shortcuts);

  return (
    <ScreenContainer scrollable includeBottomTabInset>
      <HomeTopBar
        selectedDevice={selectedDevice}
        onDevicePillPress={() => router.push('/(tabs)/devices')}
      />

      <AppHeader
        overline="WELCOME TO REMORA"
        title={'One remote.\nEvery screen.'}
        subtitle="Manage your paired televisions and open your remote layout from one place."
      />

      <View style={styles.sections}>
        <ActiveDeviceBanner
          device={selectedDevice}
          onPrimaryAction={() =>
            router.push(selectedDevice ? '/(tabs)/remote' : '/add-tv')
          }
          onSecondaryAction={() => router.push('/(tabs)/devices')}
        />

        <QuickDpadPreview onOpenRemote={() => router.push('/(tabs)/remote')} />

        <QuickAppsStrip
          shortcuts={shortcuts}
          actionLabel="Open Remote"
          onActionPress={() => router.push('/(tabs)/remote')}
          onShortcutPress={() => router.push('/(tabs)/remote')}
        />

        <QuickToolsGrid
          onOpenRemote={() => router.push('/(tabs)/remote')}
          onOpenDevices={() => router.push('/(tabs)/devices')}
          onAddTv={() => router.push('/add-tv')}
          onOpenSettings={() => router.push('/(tabs)/settings')}
        />
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  sections: {
    gap: Spacing.four,
  },
});
