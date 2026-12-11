import { useEffect } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';

import { AppText } from '@/components/ui';
import { RemoraColors, Spacing } from '@/constants/theme';
import type { ConnectionType } from '@/types';

export interface ScanStepViewProps {
  platformLabel: string;
  connectionType: ConnectionType;
  isScanning?: boolean;
  error?: string | null;
  onCancel: () => void;
}

export function ScanStepView({
  platformLabel,
  connectionType,
  isScanning = true,
  error,
  onCancel,
}: ScanStepViewProps) {
  const pulse = useSharedValue(0);

  useEffect(() => {
    pulse.value = withRepeat(
      withTiming(1, { duration: 1400, easing: Easing.out(Easing.ease) }),
      -1,
      false
    );
  }, [pulse]);

  const outerRingStyle = useAnimatedStyle(() => ({
    transform: [{ scale: 0.85 + pulse.value * 0.35 }],
    opacity: 0.55 - pulse.value * 0.45,
  }));

  return (
    <View style={styles.container}>
      <View style={styles.headerCopy}>
        <AppText variant="title">{`Looking for ${platformLabel} TVs`}</AppText>
        <AppText variant="body" tone="secondary">
          {connectionType === 'ir'
            ? 'Point your phone toward the television infrared receiver.'
            : 'Keep the television switched on and on the same Wi-Fi network.'}
        </AppText>
        {error ? (
          <AppText variant="caption" tone="danger" style={styles.errorText}>
            {error}
          </AppText>
        ) : null}
      </View>

      <View style={styles.centerStage}>
        <View style={styles.radarContainer}>
          <Animated.View style={[styles.outerRing, outerRingStyle]} />
          <View style={styles.middleRing} />
          <View style={styles.innerRing}>
            <View style={styles.centerDot} />
          </View>
        </View>

        <View style={styles.statusCopy}>
          <AppText variant="sectionTitle" style={styles.centerText}>
            {`Scanning for ${platformLabel}`}
          </AppText>
          <AppText variant="caption" tone="secondary" style={styles.centerText}>
            This usually takes a few seconds.
          </AppText>
        </View>

        <Pressable
          onPress={onCancel}
          hitSlop={12}
          style={({ pressed }) => [styles.cancelButton, pressed && styles.pressed]}
          accessibilityRole="button"
          accessibilityLabel="Cancel scan"
        >
          <AppText variant="bodyMedium" tone="secondary">
            Cancel
          </AppText>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  headerCopy: {
    gap: Spacing.two,
  },
  centerStage: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.four,
    paddingBottom: Spacing.six,
  },
  radarContainer: {
    width: 148,
    height: 148,
    alignItems: 'center',
    justifyContent: 'center',
  },
  outerRing: {
    position: 'absolute',
    width: 136,
    height: 136,
    borderRadius: 68,
    borderWidth: 1,
    borderColor: RemoraColors.accent,
  },
  middleRing: {
    position: 'absolute',
    width: 96,
    height: 96,
    borderRadius: 48,
    borderWidth: 1,
    borderColor: RemoraColors.border,
    backgroundColor: RemoraColors.surface,
  },
  innerRing: {
    width: 56,
    height: 56,
    borderRadius: 28,
    borderWidth: 1,
    borderColor: RemoraColors.border,
    backgroundColor: RemoraColors.elevated,
    alignItems: 'center',
    justifyContent: 'center',
  },
  centerDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: RemoraColors.accent,
  },
  statusCopy: {
    alignItems: 'center',
    gap: Spacing.one,
  },
  centerText: {
    textAlign: 'center',
  },
  errorText: {
    textAlign: 'center',
    marginTop: Spacing.one,
  },
  cancelButton: {
    paddingHorizontal: Spacing.four,
    paddingVertical: Spacing.two,
    marginTop: Spacing.two,
  },
  pressed: {
    opacity: 0.7,
  },
});
