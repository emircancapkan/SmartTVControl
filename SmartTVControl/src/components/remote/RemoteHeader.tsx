import { ChevronDown, Keyboard, Power } from 'lucide-react-native';
import { Pressable, StyleSheet, View } from 'react-native';

import { AppText, IconButton, StatusBadge } from '@/components/ui';
import { PLATFORM_LABEL_MAP } from '@/constants/platforms';
import { RemoraColors, Spacing } from '@/constants/theme';
import type { TVDevice } from '@/types';

export interface RemoteHeaderProps {
  device: TVDevice;
  onSwitchDevicePress: () => void;
  onPowerPress?: () => void;
}

export function RemoteHeader({
  device,
  onSwitchDevicePress,
  onPowerPress,
}: RemoteHeaderProps) {
  return (
    <View style={styles.container}>
      <View style={styles.topRow}>
        <Pressable
          onPress={onSwitchDevicePress}
          style={({ pressed }) => [styles.titleGroup, pressed && styles.pressed]}
        >
          <View style={styles.nameRow}>
            <AppText variant="subtitle" numberOfLines={1} style={styles.title}>
              {device.name}
            </AppText>
            <ChevronDown size={18} color={RemoraColors.textSecondary} />
          </View>
          <AppText variant="caption" tone="secondary">
            {[device.brand, device.room].filter(Boolean).join(' · ')}
          </AppText>
        </Pressable>

        <View style={styles.actions}>
          <IconButton
            icon={<Keyboard size={18} color={RemoraColors.textPrimary} />}
            accessibilityLabel="Keyboard input"
            variant="surface"
            size={40}
          />
          <IconButton
            icon={<Power size={18} color={RemoraColors.danger} />}
            accessibilityLabel="Power"
            onPress={onPowerPress}
            variant="danger"
            size={40}
          />
        </View>
      </View>

      <View style={styles.metaRow}>
        <StatusBadge label="READY" variant="success" showDot />
        <AppText variant="caption" tone="secondary">
          {PLATFORM_LABEL_MAP[device.platform]} ·{' '}
          {device.connectionType === 'ir' ? 'IR Blaster' : 'Wi-Fi'}
        </AppText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: Spacing.two,
    marginBottom: Spacing.three,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: Spacing.sm,
  },
  titleGroup: {
    flex: 1,
    gap: 2,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.one,
  },
  title: {
    flexShrink: 1,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
  },
  pressed: {
    opacity: 0.78,
  },
});
