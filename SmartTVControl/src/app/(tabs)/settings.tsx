import { router } from 'expo-router';
import {
  ChevronRight,
  Database,
  Gamepad2,
  RotateCcw,
  Smartphone,
  Vibrate,
} from 'lucide-react-native';

import { SettingsGroup } from '@/components/settings/SettingsGroup';
import {
  AppHeader,
  AppText,
  ScreenContainer,
  StatusBadge,
  ToggleRow,
} from '@/components/ui';
import { RemoraColors } from '@/constants/theme';
import { useAppStore, useDeviceStore, useRemoteUIStore } from '@/stores';

export default function SettingsTabScreen() {
  const hapticFeedbackEnabled = useAppStore(
    (state) => state.hapticFeedbackEnabled
  );
  const keepScreenAwake = useAppStore((state) => state.keepScreenAwake);
  const defaultNavigationMode = useAppStore(
    (state) => state.defaultNavigationMode
  );
  const setHapticFeedbackEnabled = useAppStore(
    (state) => state.setHapticFeedbackEnabled
  );
  const setKeepScreenAwake = useAppStore((state) => state.setKeepScreenAwake);
  const setDefaultNavigationMode = useAppStore(
    (state) => state.setDefaultNavigationMode
  );
  const resetOnboarding = useAppStore((state) => state.resetOnboarding);

  const setNavigationMode = useRemoteUIStore(
    (state) => state.setNavigationMode
  );
  const devices = useDeviceStore((state) => state.devices);
  const isDbInitialized = useDeviceStore((state) => state.isInitialized);

  const handleToggleDefaultPad = () => {
    const nextMode = defaultNavigationMode === 'dpad' ? 'touch' : 'dpad';
    setDefaultNavigationMode(nextMode);
    setNavigationMode(nextMode);
  };

  const handleReplayOnboarding = () => {
    resetOnboarding();
    router.replace('/');
  };

  return (
    <ScreenContainer scrollable includeBottomTabInset>
      <AppHeader
        overline="PREFERENCES"
        title="Settings"
        subtitle="Manage app behavior, navigation defaults, and local storage"
      />

      <SettingsGroup title="REMOTE PREFERENCES">
        <ToggleRow
          icon={<Vibrate size={18} color={RemoraColors.accent} />}
          title="Haptic feedback"
          subtitle="Subtle vibration when pressing remote buttons"
          value={hapticFeedbackEnabled}
          onValueChange={setHapticFeedbackEnabled}
          showDivider
        />
        <ToggleRow
          icon={<Smartphone size={18} color={RemoraColors.accent} />}
          title="Keep screen awake"
          subtitle="Prevent sleep while the remote tab is open"
          value={keepScreenAwake}
          onValueChange={setKeepScreenAwake}
          showDivider
        />
        <ToggleRow
          icon={<Gamepad2 size={18} color={RemoraColors.accent} />}
          title="Default navigation pad"
          subtitle="Tap to switch between D-Pad and Touchpad"
          onPress={handleToggleDefaultPad}
          rightAccessory={
            <StatusBadge
              label={defaultNavigationMode === 'dpad' ? 'D-PAD' : 'TOUCH'}
              variant="accent"
            />
          }
        />
      </SettingsGroup>

      <SettingsGroup title="STORAGE & ONBOARDING">
        <ToggleRow
          icon={<Database size={18} color={RemoraColors.accent} />}
          title="Local database"
          subtitle={`${devices.length} saved TV${devices.length === 1 ? '' : 's'} in SQLite`}
          rightAccessory={
            <StatusBadge
              label={isDbInitialized ? 'READY' : 'LOADING'}
              variant={isDbInitialized ? 'success' : 'neutral'}
              showDot
            />
          }
          showDivider
        />
        <ToggleRow
          icon={<RotateCcw size={18} color={RemoraColors.textSecondary} />}
          title="View welcome screen"
          subtitle="Replay the Remora introduction screen"
          onPress={handleReplayOnboarding}
          rightAccessory={
            <ChevronRight size={18} color={RemoraColors.textSecondary} />
          }
        />
      </SettingsGroup>

      <AppText variant="caption" tone="secondary">
        Remora v1.0.0 · Local preferences persisted with AsyncStorage & SQLite
      </AppText>
    </ScreenContainer>
  );
}
