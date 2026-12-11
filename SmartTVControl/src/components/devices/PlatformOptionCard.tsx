import { ArrowRight, Radio, Tv } from 'lucide-react-native';
import { Pressable, StyleSheet, View } from 'react-native';

import { AppText, StatusBadge, SurfaceCard } from '@/components/ui';
import { Radius, RemoraColors, Spacing } from '@/constants/theme';
import type { PlatformCatalogItem } from '@/types';

export interface PlatformOptionCardProps {
  item: PlatformCatalogItem;
  onPress: (item: PlatformCatalogItem) => void;
}

export function PlatformOptionCard({ item, onPress }: PlatformOptionCardProps) {
  const isInfrared = item.connectionType === 'ir';

  return (
    <Pressable
      onPress={() => onPress(item)}
      style={({ pressed }) => pressed && styles.pressed}
      accessibilityRole="button"
      accessibilityLabel={`Choose ${item.title}`}
    >
      <SurfaceCard variant="surface" padding="three" style={styles.card}>
        <View style={styles.topRow}>
          <View style={styles.iconBox}>
            {isInfrared ? (
              <Radio size={20} color={RemoraColors.warning} />
            ) : (
              <Tv size={20} color={RemoraColors.accent} />
            )}
          </View>
          <View style={styles.copy}>
            <AppText variant="overline" tone="secondary">
              {item.categoryLabel}
            </AppText>
            <AppText variant="sectionTitle">{item.title}</AppText>
            <AppText variant="caption" tone="secondary">
              {item.description}
            </AppText>
          </View>
        </View>

        <View style={styles.footer}>
          <StatusBadge
            label={item.connectionBadge}
            variant={isInfrared ? 'warning' : 'neutral'}
          />
          <View style={styles.ctaRow}>
            <AppText variant="caption" tone="primary" style={styles.ctaText}>
              Add device
            </AppText>
            <ArrowRight size={14} color={RemoraColors.accent} />
          </View>
        </View>
      </SurfaceCard>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: Spacing.three,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Spacing.sm,
  },
  iconBox: {
    width: 44,
    height: 44,
    borderRadius: Radius.md,
    backgroundColor: RemoraColors.elevated,
    borderWidth: 1,
    borderColor: RemoraColors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  copy: {
    flex: 1,
    gap: 3,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: Spacing.two,
    borderTopWidth: 1,
    borderTopColor: RemoraColors.border,
  },
  ctaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.one,
  },
  ctaText: {
    fontWeight: '600',
  },
  pressed: {
    opacity: 0.8,
  },
});
