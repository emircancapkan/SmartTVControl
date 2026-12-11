import type { ReactNode } from 'react';
import { Pressable, StyleSheet, type ViewStyle } from 'react-native';

import { Radius, RemoraColors } from '@/constants/theme';

export type IconButtonVariant = 'surface' | 'elevated' | 'danger' | 'accent';

export interface IconButtonProps {
  icon: ReactNode;
  onPress?: () => void;
  accessibilityLabel: string;
  variant?: IconButtonVariant;
  size?: number;
  circular?: boolean;
  disabled?: boolean;
  style?: ViewStyle;
}

export function IconButton({
  icon,
  onPress,
  accessibilityLabel,
  variant = 'elevated',
  size = 42,
  circular = false,
  disabled = false,
  style,
}: IconButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      style={({ pressed }) => [
        styles.base,
        {
          width: size,
          height: size,
          borderRadius: circular ? size / 2 : Radius.md,
        },
        variant === 'surface' && styles.surface,
        variant === 'elevated' && styles.elevated,
        variant === 'danger' && styles.danger,
        variant === 'accent' && styles.accent,
        pressed && styles.pressed,
        disabled && styles.disabled,
        style,
      ]}
    >
      {icon}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
  surface: {
    backgroundColor: RemoraColors.surface,
    borderColor: RemoraColors.border,
  },
  elevated: {
    backgroundColor: RemoraColors.elevated,
    borderColor: RemoraColors.border,
  },
  danger: {
    backgroundColor: RemoraColors.dangerMuted,
    borderColor: RemoraColors.border,
  },
  accent: {
    backgroundColor: RemoraColors.accentMuted,
    borderColor: RemoraColors.accent,
  },
  pressed: {
    opacity: 0.78,
  },
  disabled: {
    opacity: 0.45,
  },
});
