import { ArrowLeft } from 'lucide-react-native';
import { Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui';
import { Radius, RemoraColors, Spacing } from '@/constants/theme';

export interface SetupProgressHeaderProps {
  currentStep: number;
  totalSteps?: number;
  onBackPress: () => void;
}

export function SetupProgressHeader({
  currentStep,
  totalSteps = 5,
  onBackPress,
}: SetupProgressHeaderProps) {
  const segments = Array.from({ length: totalSteps }, (_, index) => index + 1);

  return (
    <View style={styles.row}>
      <Pressable
        onPress={onBackPress}
        hitSlop={10}
        style={({ pressed }) => [styles.backButton, pressed && styles.pressed]}
        accessibilityRole="button"
        accessibilityLabel="Go back"
      >
        <ArrowLeft size={20} color={RemoraColors.textPrimary} />
      </Pressable>

      <View style={styles.segments}>
        {segments.map((stepNumber) => {
          const isCompleted = stepNumber <= currentStep;
          return (
            <View
              key={stepNumber}
              style={[
                styles.segment,
                isCompleted ? styles.segmentActive : styles.segmentInactive,
              ]}
            />
          );
        })}
      </View>

      <AppText variant="caption" tone="secondary" style={styles.counter}>
        {currentStep}/{totalSteps}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    marginBottom: Spacing.four,
  },
  backButton: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  segments: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
  },
  segment: {
    flex: 1,
    height: 3,
    borderRadius: Radius.pill,
  },
  segmentActive: {
    backgroundColor: RemoraColors.accent,
  },
  segmentInactive: {
    backgroundColor: RemoraColors.border,
  },
  counter: {
    minWidth: 28,
    textAlign: 'right',
    fontWeight: '500',
  },
  pressed: {
    opacity: 0.7,
  },
});
