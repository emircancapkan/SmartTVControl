import { router } from 'expo-router';
import { Tv } from 'lucide-react-native';
import { Alert, StyleSheet, View } from 'react-native';

import { QuickAppsStrip } from '@/components/home/QuickAppsStrip';
import { NavigationPadCard } from '@/components/remote/NavigationPadCard';
import { RemoteControlDeck } from '@/components/remote/RemoteControlDeck';
import { RemoteHeader } from '@/components/remote/RemoteHeader';
import { AppHeader, EmptyStateCard, ScreenContainer } from '@/components/ui';
import { RemoraColors, Spacing } from '@/constants/theme';
import { useSelectedDevice } from '@/hooks/use-selected-device';
import type { RemoteKey } from '@/services/tv/keys';
import { tvManager } from '@/services/tv/manager';
import { useDeviceStore, useRemoteUIStore } from '@/stores';

export default function RemoteTabScreen() {
  const selectedDevice = useSelectedDevice();
  const shortcuts = useDeviceStore((state) => state.shortcuts);
  const navigationMode = useRemoteUIStore((state) => state.navigationMode);
  const setNavigationMode = useRemoteUIStore(
    (state) => state.setNavigationMode
  );
  const tvBrightnessPreview = useRemoteUIStore(
    (state) => state.tvBrightnessPreview
  );
  const phoneBrightnessPreview = useRemoteUIStore(
    (state) => state.phoneBrightnessPreview
  );

  const run = (action: () => Promise<void>) => {
    action().catch((error: unknown) => {
      Alert.alert(
        'TV command failed',
        error instanceof Error ? error.message : 'Unknown error'
      );
    });
  };
  const press = (key: RemoteKey) => {
    if (selectedDevice) run(() => tvManager.sendKey(selectedDevice, key));
  };

  if (!selectedDevice) {
    return (
      <ScreenContainer includeBottomTabInset>
        <AppHeader title="Remote" />
        <EmptyStateCard
          icon={<Tv size={24} color={RemoraColors.textSecondary} />}
          title="No TV selected"
          description="Add a television and the remote opens here automatically."
          actionLabel="Add a TV"
          onActionPress={() => router.push('/add-tv')}
        />
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer scrollable includeBottomTabInset>
      <RemoteHeader
        device={selectedDevice}
        onSwitchDevicePress={() => router.push('/(tabs)/devices')}
        onPowerPress={() => press('power')}
      />

      <View style={styles.sections}>
        <QuickAppsStrip
          shortcuts={shortcuts}
          title="APPS"
          uppercaseTitle
          actionLabel="Customize"
          onActionPress={() => router.push('/(tabs)/settings')}
          onShortcutPress={(shortcut) =>
            run(() => tvManager.launchApp(selectedDevice, shortcut.appId))
          }
        />

        <NavigationPadCard
          mode={navigationMode}
          onModeChange={setNavigationMode}
          onKeyPress={press}
        />

        <RemoteControlDeck
          tvBrightness={tvBrightnessPreview}
          phoneBrightness={phoneBrightnessPreview}
          onKeyPress={(id) => press(id as RemoteKey)}
        />
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  sections: {
    gap: Spacing.three,
  },
});
