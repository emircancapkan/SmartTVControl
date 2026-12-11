import { Pressable, ScrollView, StyleSheet, View } from 'react-native';

import { AppText, SectionHeader } from '@/components/ui';
import { Radius, RemoraColors, Spacing } from '@/constants/theme';
import type { AppShortcut } from '@/types';

export interface QuickAppsStripProps {
  shortcuts: AppShortcut[];
  title?: string;
  uppercaseTitle?: boolean;
  actionLabel?: string;
  onActionPress?: () => void;
  onShortcutPress?: (shortcut: AppShortcut) => void;
}

export function QuickAppsStrip({
  shortcuts,
  title = 'Apps',
  uppercaseTitle = false,
  actionLabel,
  onActionPress,
  onShortcutPress,
}: QuickAppsStripProps) {
  return (
    <View style={styles.container}>
      <SectionHeader
        title={title}
        uppercase={uppercaseTitle}
        actionLabel={actionLabel}
        onActionPress={onActionPress}
      />

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
      >
        {shortcuts.map((shortcut) => (
          <Pressable
            key={shortcut.id}
            onPress={() => onShortcutPress?.(shortcut)}
            style={({ pressed }) => [styles.tile, pressed && styles.pressed]}
          >
            <View style={styles.badge}>
              <AppText
                variant="label"
                style={{ color: shortcut.accentColor }}
              >
                {shortcut.iconKey}
              </AppText>
            </View>
            <AppText variant="caption" numberOfLines={1} style={styles.label}>
              {shortcut.label}
            </AppText>
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 0,
  },
  listContent: {
    gap: Spacing.two,
    paddingRight: Spacing.two,
  },
  tile: {
    width: 82,
    backgroundColor: RemoraColors.surface,
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: RemoraColors.border,
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.two,
    alignItems: 'center',
    gap: Spacing.two,
  },
  badge: {
    width: 36,
    height: 36,
    borderRadius: Radius.md,
    backgroundColor: RemoraColors.elevated,
    borderWidth: 1,
    borderColor: RemoraColors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    textAlign: 'center',
    fontSize: 12,
  },
  pressed: {
    opacity: 0.78,
  },
});
