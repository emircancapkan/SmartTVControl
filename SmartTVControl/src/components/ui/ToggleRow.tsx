import type { ReactNode } from 'react';
import { Pressable, StyleSheet, Switch, View } from 'react-native';

import { Radius, RemoraColors, Spacing } from '@/constants/theme';
import { AppText } from './AppText';

export interface ToggleRowProps {
  icon?: ReactNode;
  title: string;
  subtitle?: string;
  value?: boolean;
  onValueChange?: (nextValue: boolean) => void;
  onPress?: () => void;
  rightAccessory?: ReactNode;
  showDivider?: boolean;
}

export function ToggleRow({
  icon,
  title,
  subtitle,
  value,
  onValueChange,
  onPress,
  rightAccessory,
  showDivider = false,
}: ToggleRowProps) {
  const isSwitchRow = typeof value === 'boolean' && typeof onValueChange === 'function';

  const content = (
    <View style={[styles.row, showDivider && styles.divider]}>
      {icon ? <View style={styles.iconWrap}>{icon}</View> : null}
      <View style={styles.copy}>
        <AppText variant="bodyMedium">{title}</AppText>
        {subtitle ? (
          <AppText variant="caption" tone="secondary">
            {subtitle}
          </AppText>
        ) : null}
      </View>
      {isSwitchRow ? (
        <Switch
          value={value}
          onValueChange={onValueChange}
          trackColor={{
            false: RemoraColors.elevated,
            true: RemoraColors.accentMuted,
          }}
          thumbColor={value ? RemoraColors.accent : RemoraColors.textSecondary}
          ios_backgroundColor={RemoraColors.elevated}
        />
      ) : (
        rightAccessory ?? null
      )}
    </View>
  );

  if (onPress && !isSwitchRow) {
    return (
      <Pressable onPress={onPress} style={({ pressed }) => pressed && styles.pressed}>
        {content}
      </Pressable>
    );
  }

  return content;
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.sm,
    minHeight: 58,
  },
  divider: {
    borderBottomWidth: 1,
    borderBottomColor: RemoraColors.border,
  },
  iconWrap: {
    width: 36,
    height: 36,
    borderRadius: Radius.sm,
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
  pressed: {
    opacity: 0.75,
  },
});
