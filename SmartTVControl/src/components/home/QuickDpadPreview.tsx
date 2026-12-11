import { ChevronDown, ChevronLeft, ChevronRight, ChevronUp } from 'lucide-react-native';
import { Pressable, StyleSheet, View } from 'react-native';

import { AppText, SectionHeader, SurfaceCard } from '@/components/ui';
import { RemoraColors, Spacing } from '@/constants/theme';

export interface QuickDpadPreviewProps {
  onOpenRemote: () => void;
}

export function QuickDpadPreview({ onOpenRemote }: QuickDpadPreviewProps) {
  return (
    <SurfaceCard variant="surface" padding="three">
      <SectionHeader
        title="D-Pad"
        actionLabel="Open Remote"
        onActionPress={onOpenRemote}
      />

      <Pressable
        onPress={onOpenRemote}
        style={({ pressed }) => [styles.padContainer, pressed && styles.pressed]}
        accessibilityRole="button"
        accessibilityLabel="Open full remote D-Pad"
      >
        <View style={styles.ring}>
          <View style={styles.topArrow}>
            <ChevronUp size={20} color={RemoraColors.textPrimary} />
          </View>
          <View style={styles.middleRow}>
            <ChevronLeft size={20} color={RemoraColors.textPrimary} />
            <View style={styles.okButton}>
              <AppText variant="label" tone="accent">
                OK
              </AppText>
            </View>
            <ChevronRight size={20} color={RemoraColors.textPrimary} />
          </View>
          <View style={styles.bottomArrow}>
            <ChevronDown size={20} color={RemoraColors.textPrimary} />
          </View>
        </View>
        <AppText variant="caption" tone="secondary">
          Tap to open the interactive remote workspace
        </AppText>
      </Pressable>
    </SurfaceCard>
  );
}

const styles = StyleSheet.create({
  padContainer: {
    alignItems: 'center',
    gap: Spacing.sm,
    paddingVertical: Spacing.two,
  },
  ring: {
    width: 172,
    height: 172,
    borderRadius: 86,
    backgroundColor: RemoraColors.elevated,
    borderWidth: 1,
    borderColor: RemoraColors.border,
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: Spacing.three,
    paddingHorizontal: Spacing.three,
  },
  topArrow: {
    alignItems: 'center',
  },
  middleRow: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  bottomArrow: {
    alignItems: 'center',
  },
  okButton: {
    width: 62,
    height: 62,
    borderRadius: 31,
    backgroundColor: RemoraColors.surface,
    borderWidth: 1,
    borderColor: RemoraColors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: {
    opacity: 0.85,
  },
});
