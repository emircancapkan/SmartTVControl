import type { ReactNode } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { AppText, SurfaceCard } from '@/components/ui';
import { Radius, RemoraColors, Spacing } from '@/constants/theme';

export interface RemoteKeyItem {
  id: string;
  label: string;
  icon: ReactNode;
  highlighted?: boolean;
}

export interface ButtonGroupCardProps {
  title: string;
  items: RemoteKeyItem[];
  onKeyPress?: (id: string) => void;
}

export function ButtonGroupCard({
  title,
  items,
  onKeyPress,
}: ButtonGroupCardProps) {
  return (
    <SurfaceCard variant="surface" padding="three" style={styles.card}>
      <AppText variant="overline" tone="secondary">
        {title}
      </AppText>

      <View style={styles.row}>
        {items.map((item) => (
          <Pressable
            key={item.id}
            onPress={() => onKeyPress?.(item.id)}
            style={({ pressed }) => [
              styles.keyButton,
              item.highlighted && styles.keyButtonHighlighted,
              pressed && styles.pressed,
            ]}
          >
            {item.icon}
            <AppText
              variant="label"
              tone={item.highlighted ? 'accent' : 'secondary'}
              numberOfLines={1}
            >
              {item.label}
            </AppText>
          </Pressable>
        ))}
      </View>
    </SurfaceCard>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: Spacing.sm,
  },
  row: {
    flexDirection: 'row',
    gap: Spacing.two,
  },
  keyButton: {
    flex: 1,
    minHeight: 64,
    borderRadius: Radius.lg,
    backgroundColor: RemoraColors.elevated,
    borderWidth: 1,
    borderColor: RemoraColors.border,
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.xs,
    paddingHorizontal: Spacing.one,
    paddingVertical: Spacing.two,
  },
  keyButtonHighlighted: {
    backgroundColor: RemoraColors.accentMuted,
    borderColor: RemoraColors.accent,
  },
  pressed: {
    opacity: 0.78,
  },
});
