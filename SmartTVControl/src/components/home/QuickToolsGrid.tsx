import { Gamepad2, Plus, Settings, Tv } from 'lucide-react-native';
import { Pressable, StyleSheet, View } from 'react-native';

import { AppText, SectionHeader } from '@/components/ui';
import { Radius, RemoraColors, Spacing } from '@/constants/theme';

export interface QuickToolsGridProps {
  onOpenRemote: () => void;
  onOpenDevices: () => void;
  onAddTv: () => void;
  onOpenSettings: () => void;
}

export function QuickToolsGrid({
  onOpenRemote,
  onOpenDevices,
  onAddTv,
  onOpenSettings,
}: QuickToolsGridProps) {
  const tools = [
    {
      id: 'remote',
      title: 'Remote',
      subtitle: 'D-Pad & media keys',
      icon: <Gamepad2 size={18} color={RemoraColors.accent} />,
      onPress: onOpenRemote,
    },
    {
      id: 'devices',
      title: 'My TVs',
      subtitle: 'Manage paired TVs',
      icon: <Tv size={18} color={RemoraColors.accent} />,
      onPress: onOpenDevices,
    },
    {
      id: 'add-tv',
      title: 'Add TV',
      subtitle: 'Choose TV platform',
      icon: <Plus size={18} color={RemoraColors.accent} />,
      onPress: onAddTv,
    },
    {
      id: 'settings',
      title: 'Settings',
      subtitle: 'App & storage prefs',
      icon: <Settings size={18} color={RemoraColors.accent} />,
      onPress: onOpenSettings,
    },
  ];

  return (
    <View>
      <SectionHeader title="Tools" />
      <View style={styles.grid}>
        {tools.map((tool) => (
          <Pressable
            key={tool.id}
            onPress={tool.onPress}
            style={({ pressed }) => [styles.card, pressed && styles.pressed]}
          >
            <View style={styles.iconBox}>{tool.icon}</View>
            <View style={styles.copy}>
              <AppText variant="bodyMedium">{tool.title}</AppText>
              <AppText variant="caption" tone="secondary" numberOfLines={1}>
                {tool.subtitle}
              </AppText>
            </View>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.two,
  },
  card: {
    width: '48.8%',
    backgroundColor: RemoraColors.surface,
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: RemoraColors.border,
    padding: Spacing.three,
    gap: Spacing.sm,
  },
  iconBox: {
    width: 34,
    height: 34,
    borderRadius: Radius.sm,
    backgroundColor: RemoraColors.elevated,
    borderWidth: 1,
    borderColor: RemoraColors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  copy: {
    gap: 2,
  },
  pressed: {
    opacity: 0.78,
  },
});
