import { Pressable, StyleSheet, View } from 'react-native';

import { AppText, StatusBadge } from '@/components/ui';
import { RemoraColors, Spacing } from '@/constants/theme';
import type { TVDevice } from '@/types';

export interface HomeTopBarProps {
  selectedDevice: TVDevice | null;
  onDevicePillPress: () => void;
}

export function HomeTopBar({
  selectedDevice,
  onDevicePillPress,
}: HomeTopBarProps) {
  return (
    <View style={styles.row}>
      <View style={styles.brand}>
        <View style={styles.brandDot} />
        <AppText variant="sectionTitle">Remora</AppText>
      </View>

      <Pressable
        onPress={onDevicePillPress}
        style={({ pressed }) => pressed && styles.pressed}
        accessibilityRole="button"
        accessibilityLabel="Select or view TVs"
      >
        <StatusBadge
          label={selectedDevice ? selectedDevice.name : 'No TV paired'}
          variant={selectedDevice ? 'accent' : 'neutral'}
          showDot
        />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Spacing.three,
  },
  brand: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
  },
  brandDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: RemoraColors.accent,
  },
  pressed: {
    opacity: 0.75,
  },
});
