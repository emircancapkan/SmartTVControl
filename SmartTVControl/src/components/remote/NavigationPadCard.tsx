import { ChevronDown, ChevronLeft, ChevronRight, ChevronUp } from 'lucide-react-native';
import { Pressable, StyleSheet, View } from 'react-native';

import { AppText, SurfaceCard } from '@/components/ui';
import { Radius, RemoraColors, Spacing } from '@/constants/theme';
import type { RemoteNavigationMode } from '@/types';

export interface NavigationPadCardProps {
  mode: RemoteNavigationMode;
  onModeChange: (mode: RemoteNavigationMode) => void;
  onKeyPress?: (key: 'up' | 'down' | 'left' | 'right' | 'ok') => void;
}

export function NavigationPadCard({
  mode,
  onModeChange,
  onKeyPress,
}: NavigationPadCardProps) {
  return (
    <SurfaceCard variant="surface" padding="three" style={styles.card}>
      <View style={styles.header}>
        <AppText variant="overline" tone="secondary">
          NAVIGATION
        </AppText>

        <View style={styles.segmented}>
          <Pressable
            onPress={() => onModeChange('touch')}
            style={[
              styles.segment,
              mode === 'touch' && styles.segmentActive,
            ]}
          >
            <AppText
              variant="overline"
              tone={mode === 'touch' ? 'accent' : 'secondary'}
            >
              TOUCH
            </AppText>
          </Pressable>
          <Pressable
            onPress={() => onModeChange('dpad')}
            style={[
              styles.segment,
              mode === 'dpad' && styles.segmentActive,
            ]}
          >
            <AppText
              variant="overline"
              tone={mode === 'dpad' ? 'accent' : 'secondary'}
            >
              D-PAD
            </AppText>
          </Pressable>
        </View>
      </View>

      {mode === 'dpad' ? (
        <View style={styles.padArea}>
          <View style={styles.dpadRing}>
            <Pressable
              style={styles.dirButton}
              accessibilityLabel="Up"
              onPress={() => onKeyPress?.('up')}
            >
              <ChevronUp size={22} color={RemoraColors.textPrimary} />
            </Pressable>

            <View style={styles.middleRow}>
              <Pressable
              style={styles.dirButton}
              accessibilityLabel="Left"
              onPress={() => onKeyPress?.('left')}
            >
                <ChevronLeft size={22} color={RemoraColors.textPrimary} />
              </Pressable>

              <Pressable
                style={styles.okCircle}
                accessibilityLabel="OK"
                onPress={() => onKeyPress?.('ok')}
              >
                <AppText variant="bodyMedium" tone="accent" style={styles.okLabel}>
                  OK
                </AppText>
              </Pressable>

              <Pressable
              style={styles.dirButton}
              accessibilityLabel="Right"
              onPress={() => onKeyPress?.('right')}
            >
                <ChevronRight size={22} color={RemoraColors.textPrimary} />
              </Pressable>
            </View>

            <Pressable
              style={styles.dirButton}
              accessibilityLabel="Down"
              onPress={() => onKeyPress?.('down')}
            >
              <ChevronDown size={22} color={RemoraColors.textPrimary} />
            </Pressable>
          </View>
          <AppText variant="caption" tone="secondary">
            Tap arrows to navigate · OK to select
          </AppText>
        </View>
      ) : (
        <View style={styles.touchArea}>
          <View style={styles.touchPad}>
            <AppText variant="bodyMedium" tone="secondary">
              Touchpad Surface
            </AppText>
            <AppText variant="caption" tone="secondary">
              Gesture navigation shell ready
            </AppText>
          </View>
        </View>
      )}
    </SurfaceCard>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: Spacing.three,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  segmented: {
    flexDirection: 'row',
    backgroundColor: RemoraColors.background,
    borderRadius: Radius.pill,
    borderWidth: 1,
    borderColor: RemoraColors.border,
    padding: 3,
    gap: 2,
  },
  segment: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.one,
    borderRadius: Radius.pill,
  },
  segmentActive: {
    backgroundColor: RemoraColors.accentMuted,
  },
  padArea: {
    alignItems: 'center',
    gap: Spacing.sm,
    paddingVertical: Spacing.one,
  },
  dpadRing: {
    width: 212,
    height: 212,
    borderRadius: 106,
    backgroundColor: RemoraColors.elevated,
    borderWidth: 1,
    borderColor: RemoraColors.border,
    padding: Spacing.three,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  middleRow: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  dirButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  okCircle: {
    width: 74,
    height: 74,
    borderRadius: 37,
    backgroundColor: RemoraColors.surface,
    borderWidth: 1,
    borderColor: RemoraColors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  okLabel: {
    fontWeight: '700',
  },
  touchArea: {
    paddingVertical: Spacing.one,
  },
  touchPad: {
    height: 212,
    borderRadius: Radius.lg,
    backgroundColor: RemoraColors.elevated,
    borderWidth: 1,
    borderColor: RemoraColors.border,
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.one,
  },
});
