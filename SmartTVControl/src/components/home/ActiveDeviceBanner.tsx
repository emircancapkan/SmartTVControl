import { Tv } from 'lucide-react-native';
import { StyleSheet, View } from 'react-native';

import {
  AppText,
  PrimaryButton,
  StatusBadge,
  SurfaceCard,
} from '@/components/ui';
import { PLATFORM_LABEL_MAP } from '@/constants/platforms';
import { Radius, RemoraColors, Spacing } from '@/constants/theme';
import type { TVDevice } from '@/types';

export interface ActiveDeviceBannerProps {
  device: TVDevice | null;
  onPrimaryAction: () => void;
  onSecondaryAction: () => void;
}

export function ActiveDeviceBanner({
  device,
  onPrimaryAction,
  onSecondaryAction,
}: ActiveDeviceBannerProps) {
  return (
    <SurfaceCard variant="surface" padding="three" style={styles.card}>
      <View style={styles.headerRow}>
        <View style={styles.iconBox}>
          <Tv size={20} color={RemoraColors.accent} />
        </View>
        <View style={styles.copy}>
          <AppText variant="sectionTitle" numberOfLines={1}>
            {device ? device.name : 'No TV selected'}
          </AppText>
          <AppText variant="caption" tone="secondary" numberOfLines={1}>
            {device
              ? [device.brand, device.room ?? PLATFORM_LABEL_MAP[device.platform]]
                  .filter(Boolean)
                  .join(' · ')
              : 'Pair a television to unlock quick controls'}
          </AppText>
        </View>
        <StatusBadge
          label={device ? 'READY' : 'OFFLINE'}
          variant={device ? 'accent' : 'neutral'}
        />
      </View>

      <View style={styles.actionsRow}>
        <PrimaryButton
          label={device ? 'Open Remote' : 'Pair a TV'}
          onPress={onPrimaryAction}
          size="md"
          style={styles.primaryAction}
        />
        <PrimaryButton
          label={device ? 'Switch' : 'Browse'}
          onPress={onSecondaryAction}
          variant="secondary"
          size="md"
        />
      </View>
    </SurfaceCard>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: Spacing.three,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  iconBox: {
    width: 42,
    height: 42,
    borderRadius: Radius.md,
    backgroundColor: RemoraColors.elevated,
    borderWidth: 1,
    borderColor: RemoraColors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  copy: {
    flex: 1,
    gap: 2,
  },
  actionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
  },
  primaryAction: {
    flex: 1,
  },
});
