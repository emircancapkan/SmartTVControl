import { Play } from 'lucide-react-native';
import { StyleSheet, View } from 'react-native';

import { Radius, RemoraColors, Spacing } from '@/constants/theme';

export function OnboardingHero() {
  return (
    <View style={styles.stage}>
      <View style={styles.tvStandWrapper}>
        <View style={styles.tvFrame}>
          <View style={styles.tvStatusDot} />
          <View style={styles.tvScreen}>
            <View style={styles.playBadge}>
              <Play
                size={22}
                color={RemoraColors.accent}
                fill={RemoraColors.accent}
              />
            </View>
          </View>
        </View>
        <View style={styles.tvNeck} />
        <View style={styles.tvBase} />
      </View>

      <View style={styles.remoteBody}>
        <View style={styles.remotePowerDot} />
        <View style={styles.remoteRing}>
          <View style={styles.remoteCenterDot} />
        </View>
        <View style={styles.remoteGrid}>
          <View style={styles.remoteKey} />
          <View style={styles.remoteKey} />
          <View style={styles.remoteKey} />
          <View style={styles.remoteKey} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  stage: {
    width: 240,
    height: 156,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  tvStandWrapper: {
    alignItems: 'center',
  },
  tvFrame: {
    width: 176,
    height: 112,
    borderRadius: Radius.lg,
    backgroundColor: RemoraColors.surface,
    borderWidth: 1.5,
    borderColor: RemoraColors.border,
    padding: Spacing.two,
    justifyContent: 'center',
  },
  tvStatusDot: {
    position: 'absolute',
    top: 8,
    right: 10,
    width: 5,
    height: 5,
    borderRadius: 2.5,
    backgroundColor: RemoraColors.accent,
  },
  tvScreen: {
    flex: 1,
    borderRadius: Radius.md,
    backgroundColor: RemoraColors.background,
    borderWidth: 1,
    borderColor: RemoraColors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  playBadge: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: RemoraColors.elevated,
    borderWidth: 1,
    borderColor: RemoraColors.border,
    alignItems: 'center',
    justifyContent: 'center',
    paddingLeft: 2,
  },
  tvNeck: {
    width: 16,
    height: 10,
    backgroundColor: RemoraColors.elevated,
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderColor: RemoraColors.border,
  },
  tvBase: {
    width: 72,
    height: 5,
    borderRadius: 3,
    backgroundColor: RemoraColors.elevated,
    borderWidth: 1,
    borderColor: RemoraColors.border,
  },
  remoteBody: {
    position: 'absolute',
    right: 6,
    bottom: 2,
    width: 46,
    height: 92,
    borderRadius: Radius.lg,
    backgroundColor: RemoraColors.elevated,
    borderWidth: 1.5,
    borderColor: RemoraColors.border,
    alignItems: 'center',
    paddingVertical: Spacing.two,
    justifyContent: 'space-between',
  },
  remotePowerDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: RemoraColors.accent,
  },
  remoteRing: {
    width: 26,
    height: 26,
    borderRadius: 13,
    borderWidth: 1.5,
    borderColor: RemoraColors.accent,
    backgroundColor: RemoraColors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  remoteCenterDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: RemoraColors.accent,
  },
  remoteGrid: {
    width: 26,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 4,
  },
  remoteKey: {
    width: 10,
    height: 6,
    borderRadius: 3,
    backgroundColor: RemoraColors.border,
  },
});
