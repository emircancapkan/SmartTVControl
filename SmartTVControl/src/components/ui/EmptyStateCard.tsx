import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { Radius, RemoraColors, Spacing } from '@/constants/theme';
import { AppText } from './AppText';
import { PrimaryButton } from './PrimaryButton';
import { SurfaceCard } from './SurfaceCard';

export interface EmptyStateCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  actionLabel?: string;
  onActionPress?: () => void;
  fullWidthButton?: boolean;
}

export function EmptyStateCard({
  icon,
  title,
  description,
  actionLabel,
  onActionPress,
  fullWidthButton = true,
}: EmptyStateCardProps) {
  return (
    <SurfaceCard variant="surface" padding="four" style={styles.card}>
      <View style={styles.iconBox}>{icon}</View>
      <View style={styles.copy}>
        <AppText variant="subtitle" style={styles.title}>
          {title}
        </AppText>
        <AppText variant="caption" tone="secondary" style={styles.description}>
          {description}
        </AppText>
      </View>
      {actionLabel && onActionPress ? (
        <PrimaryButton
          label={actionLabel}
          onPress={onActionPress}
          fullWidth={fullWidthButton}
        />
      ) : null}
    </SurfaceCard>
  );
}

const styles = StyleSheet.create({
  card: {
    alignItems: 'center',
    gap: Spacing.three,
  },
  iconBox: {
    width: 52,
    height: 52,
    borderRadius: Radius.lg,
    backgroundColor: RemoraColors.elevated,
    borderWidth: 1,
    borderColor: RemoraColors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  copy: {
    alignItems: 'center',
    gap: Spacing.xs,
  },
  title: {
    textAlign: 'center',
    fontSize: 18,
    lineHeight: 24,
  },
  description: {
    textAlign: 'center',
    maxWidth: 280,
  },
});
