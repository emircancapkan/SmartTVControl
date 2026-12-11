import { Monitor, Smartphone } from 'lucide-react-native';
import { StyleSheet, View } from 'react-native';

import { AppText, SurfaceCard } from '@/components/ui';
import { Radius, RemoraColors, Spacing } from '@/constants/theme';

export interface BrightnessCardProps {
  tvBrightness: number;
  phoneBrightness: number;
}

interface BrightnessRowProps {
  icon: typeof Monitor;
  label: string;
  value: number;
}

function BrightnessBarRow({ icon: Icon, label, value }: BrightnessRowProps) {
  return (
    <View style={styles.sliderBlock}>
      <View style={styles.labelRow}>
        <View style={styles.labelLeft}>
          <Icon size={15} color={RemoraColors.textSecondary} />
          <AppText variant="caption" tone="primary">
            {label}
          </AppText>
        </View>
        <AppText variant="caption" tone="secondary">
          {value}%
        </AppText>
      </View>

      <View style={styles.track}>
        <View style={[styles.fill, { width: `${value}%` }]} />
        <View style={[styles.thumb, { left: `${value}%` }]} />
      </View>
    </View>
  );
}

export function BrightnessCard({
  tvBrightness,
  phoneBrightness,
}: BrightnessCardProps) {
  return (
    <SurfaceCard variant="surface" padding="three" style={styles.card}>
      <AppText variant="overline" tone="secondary">
        BRIGHTNESS
      </AppText>
      <BrightnessBarRow icon={Monitor} label="TV screen" value={tvBrightness} />
      <BrightnessBarRow
        icon={Smartphone}
        label="Phone screen"
        value={phoneBrightness}
      />
    </SurfaceCard>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: Spacing.three,
  },
  sliderBlock: {
    gap: Spacing.two,
  },
  labelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  labelLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
  },
  track: {
    height: 6,
    borderRadius: Radius.pill,
    backgroundColor: RemoraColors.elevated,
    position: 'relative',
    justifyContent: 'center',
  },
  fill: {
    height: 6,
    borderRadius: Radius.pill,
    backgroundColor: RemoraColors.accent,
  },
  thumb: {
    position: 'absolute',
    width: 14,
    height: 14,
    borderRadius: 7,
    marginLeft: -7,
    backgroundColor: RemoraColors.textPrimary,
    borderWidth: 2,
    borderColor: RemoraColors.background,
  },
});
