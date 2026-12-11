import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { ArrowLeft } from 'lucide-react-native';

import { RemoraColors, Spacing } from '@/constants/theme';
import { AppText } from './AppText';
import { IconButton } from './IconButton';

export interface AppHeaderProps {
  overline?: string;
  title: string;
  subtitle?: string;
  onBackPress?: () => void;
  rightAccessory?: ReactNode;
}

export function AppHeader({
  overline,
  title,
  subtitle,
  onBackPress,
  rightAccessory,
}: AppHeaderProps) {
  return (
    <View style={styles.container}>
      {onBackPress ? (
        <View style={styles.backRow}>
          <IconButton
            icon={<ArrowLeft size={18} color={RemoraColors.textPrimary} />}
            onPress={onBackPress}
            accessibilityLabel="Go back"
            variant="surface"
            size={38}
          />
          {overline ? (
            <AppText variant="overline" tone="secondary">
              {overline}
            </AppText>
          ) : null}
        </View>
      ) : null}

      <View style={styles.titleRow}>
        <View style={styles.titleCopy}>
          {!onBackPress && overline ? (
            <AppText variant="overline" tone="secondary">
              {overline}
            </AppText>
          ) : null}
          <AppText variant="title">{title}</AppText>
          {subtitle ? (
            <AppText variant="caption" tone="secondary">
              {subtitle}
            </AppText>
          ) : null}
        </View>
        {rightAccessory ? <View style={styles.accessory}>{rightAccessory}</View> : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: Spacing.sm,
    marginBottom: Spacing.three,
  },
  backRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: Spacing.sm,
  },
  titleCopy: {
    flex: 1,
    gap: Spacing.one,
  },
  accessory: {
    paddingTop: Spacing.one,
  },
});
