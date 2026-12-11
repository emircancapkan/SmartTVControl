import { StyleSheet, View, type ViewProps } from 'react-native';

import { Radius, RemoraColors, Spacing } from '@/constants/theme';

export type SurfaceCardVariant = 'surface' | 'elevated' | 'outline';

export interface SurfaceCardProps extends ViewProps {
  variant?: SurfaceCardVariant;
  padding?: keyof typeof Spacing | 'none';
}

const CARD_BG_MAP: Record<SurfaceCardVariant, string> = {
  surface: RemoraColors.surface,
  elevated: RemoraColors.elevated,
  outline: RemoraColors.background,
};

export function SurfaceCard({
  variant = 'surface',
  padding = 'three',
  style,
  children,
  ...props
}: SurfaceCardProps) {
  const paddingValue = padding === 'none' ? 0 : Spacing[padding];

  return (
    <View
      style={[
        styles.base,
        {
          backgroundColor: CARD_BG_MAP[variant],
          padding: paddingValue,
        },
        style,
      ]}
      {...props}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: Radius.xl,
    borderWidth: 1,
    borderColor: RemoraColors.border,
  },
});
