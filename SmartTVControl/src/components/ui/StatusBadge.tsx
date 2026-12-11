import { StyleSheet, View, type ViewStyle } from 'react-native';

import { Radius, RemoraColors, Spacing } from '@/constants/theme';
import { AppText } from './AppText';

export type StatusBadgeVariant = 'neutral' | 'accent' | 'success' | 'warning' | 'danger';

export interface StatusBadgeProps {
  label: string;
  variant?: StatusBadgeVariant;
  showDot?: boolean;
  style?: ViewStyle;
}

const BADGE_STYLE_MAP: Record<
  StatusBadgeVariant,
  { backgroundColor: string; borderColor: string; textColor: string; dotColor: string }
> = {
  neutral: {
    backgroundColor: RemoraColors.elevated,
    borderColor: RemoraColors.border,
    textColor: RemoraColors.textSecondary,
    dotColor: RemoraColors.textSecondary,
  },
  accent: {
    backgroundColor: RemoraColors.accentMuted,
    borderColor: RemoraColors.border,
    textColor: RemoraColors.accent,
    dotColor: RemoraColors.accent,
  },
  success: {
    backgroundColor: RemoraColors.successMuted,
    borderColor: RemoraColors.border,
    textColor: RemoraColors.success,
    dotColor: RemoraColors.success,
  },
  warning: {
    backgroundColor: RemoraColors.warningMuted,
    borderColor: RemoraColors.border,
    textColor: RemoraColors.warning,
    dotColor: RemoraColors.warning,
  },
  danger: {
    backgroundColor: RemoraColors.dangerMuted,
    borderColor: RemoraColors.border,
    textColor: RemoraColors.danger,
    dotColor: RemoraColors.danger,
  },
};

export function StatusBadge({
  label,
  variant = 'neutral',
  showDot = false,
  style,
}: StatusBadgeProps) {
  const palette = BADGE_STYLE_MAP[variant];

  return (
    <View
      style={[
        styles.badge,
        {
          backgroundColor: palette.backgroundColor,
          borderColor: palette.borderColor,
        },
        style,
      ]}
    >
      {showDot && <View style={[styles.dot, { backgroundColor: palette.dotColor }]} />}
      <AppText
        variant="overline"
        style={{ color: palette.textColor }}
        numberOfLines={1}
      >
        {label}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: Spacing.xs,
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.one,
    borderRadius: Radius.pill,
    borderWidth: 1,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
});
