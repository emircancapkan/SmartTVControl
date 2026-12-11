import type { BottomTabBarProps } from 'expo-router/js-tabs';
import { Gamepad2, Home, Settings, Tv } from 'lucide-react-native';
import { Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/AppText';
import { Radius, RemoraColors, Spacing } from '@/constants/theme';

const TAB_ICON_MAP = {
  index: Home,
  remote: Gamepad2,
  devices: Tv,
  settings: Settings,
} as const;

export function RemoraTabBar({
  state,
  descriptors,
  emitter,
  navigateToTab,
  insets,
}: BottomTabBarProps) {
  const bottomOffset = Math.max(insets.bottom, Spacing.sm);

  return (
    <View style={[styles.wrapper, { paddingBottom: bottomOffset }]}>
      <View style={styles.bar}>
        {state.routes.map((route, index) => {
          const { options } = descriptors[route.key];
          const isFocused = state.index === index;

          const label =
            typeof options.tabBarLabel === 'string'
              ? options.tabBarLabel
              : options.title ?? route.name;

          const IconComponent =
            TAB_ICON_MAP[route.name as keyof typeof TAB_ICON_MAP] ?? Home;

          const onPress = () => {
            const event = emitter.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });

            if (!isFocused && !event.defaultPrevented) {
              navigateToTab(route.key);
            }
          };

          const onLongPress = () => {
            emitter.emit({
              type: 'tabLongPress',
              target: route.key,
            });
          };

          const tintColor = isFocused
            ? RemoraColors.accent
            : RemoraColors.textSecondary;

          return (
            <Pressable
              key={route.key}
              accessibilityRole="button"
              accessibilityState={isFocused ? { selected: true } : {}}
              accessibilityLabel={options.tabBarAccessibilityLabel ?? label}
              onPress={onPress}
              onLongPress={onLongPress}
              style={[styles.tabItem, isFocused && styles.tabItemActive]}
            >
              <IconComponent size={20} color={tintColor} strokeWidth={2} />
              <AppText
                variant="label"
                style={[styles.tabLabel, { color: tintColor }]}
                numberOfLines={1}
              >
                {label}
              </AppText>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    paddingHorizontal: Spacing.three,
    paddingTop: Spacing.one,
    backgroundColor: 'transparent',
  },
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: RemoraColors.surface,
    borderRadius: Radius.xxl,
    borderWidth: 1,
    borderColor: RemoraColors.border,
    padding: Spacing.xs,
    gap: Spacing.one,
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.two,
    borderRadius: Radius.lg,
    gap: 3,
  },
  tabItemActive: {
    backgroundColor: RemoraColors.elevated,
  },
  tabLabel: {
    fontSize: 11,
    lineHeight: 14,
  },
});
