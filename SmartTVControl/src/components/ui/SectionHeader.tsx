import { Pressable, StyleSheet, View } from 'react-native';

import { Spacing } from '@/constants/theme';
import { AppText } from './AppText';

export interface SectionHeaderProps {
  title: string;
  actionLabel?: string;
  onActionPress?: () => void;
  uppercase?: boolean;
}

export function SectionHeader({
  title,
  actionLabel,
  onActionPress,
  uppercase = false,
}: SectionHeaderProps) {
  return (
    <View style={styles.container}>
      <AppText
        variant={uppercase ? 'overline' : 'sectionTitle'}
        tone={uppercase ? 'secondary' : 'primary'}
      >
        {title}
      </AppText>
      {actionLabel && onActionPress ? (
        <Pressable
          onPress={onActionPress}
          hitSlop={8}
          style={({ pressed }) => pressed && styles.pressed}
        >
          <AppText variant="caption" tone="accent">
            {actionLabel}
          </AppText>
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Spacing.sm,
  },
  pressed: {
    opacity: 0.7,
  },
});
