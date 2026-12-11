import { Check, Star, Trash2, Tv } from 'lucide-react-native';
import { Pressable, StyleSheet, View } from 'react-native';

import {
  AppText,
  IconButton,
  StatusBadge,
  SurfaceCard,
} from '@/components/ui';
import { PLATFORM_LABEL_MAP } from '@/constants/platforms';
import { Radius, RemoraColors, Spacing } from '@/constants/theme';
import type { TVDevice } from '@/types';

export interface DeviceListItemProps {
  device: TVDevice;
  isSelected: boolean;
  onSelect: (device: TVDevice) => void;
  onToggleFavorite: (id: string) => void;
  onDelete: (id: string) => void;
}

export function DeviceListItem({
  device,
  isSelected,
  onSelect,
  onToggleFavorite,
  onDelete,
}: DeviceListItemProps) {
  return (
    <Pressable
      onPress={() => onSelect(device)}
      style={({ pressed }) => pressed && styles.pressed}
    >
      <SurfaceCard
        variant={isSelected ? 'elevated' : 'surface'}
        padding="three"
        style={[styles.card, isSelected && styles.selectedBorder]}
      >
        <View style={styles.row}>
          <View style={styles.iconBox}>
            <Tv
              size={20}
              color={isSelected ? RemoraColors.accent : RemoraColors.textSecondary}
            />
          </View>

          <View style={styles.copy}>
            <View style={styles.titleRow}>
              <AppText variant="sectionTitle" numberOfLines={1} style={styles.name}>
                {device.name}
              </AppText>
              {isSelected ? (
                <StatusBadge label="ACTIVE" variant="accent" showDot />
              ) : null}
            </View>
            <AppText variant="caption" tone="secondary" numberOfLines={1}>
              {[device.brand, device.model, device.room]
                .filter(Boolean)
                .join(' · ') || PLATFORM_LABEL_MAP[device.platform]}
            </AppText>
          </View>
        </View>

        <View style={styles.footer}>
          <StatusBadge
            label={device.connectionType === 'ir' ? 'IR BLASTER' : 'WI-FI'}
            variant="neutral"
          />

          <View style={styles.actions}>
            <IconButton
              icon={
                <Star
                  size={16}
                  color={
                    device.isFavorite
                      ? RemoraColors.accent
                      : RemoraColors.textSecondary
                  }
                  fill={device.isFavorite ? RemoraColors.accent : 'transparent'}
                />
              }
              onPress={() => onToggleFavorite(device.id)}
              accessibilityLabel={`Favorite ${device.name}`}
              size={34}
              variant="surface"
            />
            <IconButton
              icon={<Check size={16} color={RemoraColors.accent} />}
              onPress={() => onSelect(device)}
              accessibilityLabel={`Select ${device.name}`}
              size={34}
              variant={isSelected ? 'accent' : 'surface'}
            />
            <IconButton
              icon={<Trash2 size={16} color={RemoraColors.danger} />}
              onPress={() => onDelete(device.id)}
              accessibilityLabel={`Remove ${device.name}`}
              size={34}
              variant="danger"
            />
          </View>
        </View>
      </SurfaceCard>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: Spacing.sm,
  },
  selectedBorder: {
    borderColor: RemoraColors.accent,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  iconBox: {
    width: 44,
    height: 44,
    borderRadius: Radius.md,
    backgroundColor: RemoraColors.background,
    borderWidth: 1,
    borderColor: RemoraColors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  copy: {
    flex: 1,
    gap: 2,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.two,
  },
  name: {
    flex: 1,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: Spacing.two,
    borderTopWidth: 1,
    borderTopColor: RemoraColors.border,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
  },
  pressed: {
    opacity: 0.85,
  },
});
