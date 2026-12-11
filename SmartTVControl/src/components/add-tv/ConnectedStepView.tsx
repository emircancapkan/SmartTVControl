import { Check } from 'lucide-react-native';
import { StyleSheet, View } from 'react-native';

import { AppText, PrimaryButton } from '@/components/ui';
import { RemoraColors, Spacing } from '@/constants/theme';
import type { DiscoveredTVPreview } from '@/types';

export interface ConnectedStepViewProps {
  device: DiscoveredTVPreview;
  onContinue: () => void;
}

export function ConnectedStepView({
  device,
  onContinue,
}: ConnectedStepViewProps) {
  return (
    <View style={styles.container}>
      <View style={styles.headerCopy}>
        <AppText variant="title">Connected</AppText>
        <AppText variant="body" tone="secondary">
          The pairing handshake completed.
        </AppText>
      </View>

      <View style={styles.centerStage}>
        <View style={styles.checkCircle}>
          <Check size={28} color={RemoraColors.accent} strokeWidth={2.5} />
        </View>

        <View style={styles.statusCopy}>
          <AppText variant="sectionTitle" style={styles.centerText}>
            {`${device.name} is connected`}
          </AppText>
          <AppText variant="caption" tone="secondary" style={styles.centerText}>
            You can now control this television with Remora.
          </AppText>
        </View>

        <PrimaryButton
          label="Name your TV"
          onPress={onContinue}
          fullWidth
        />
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
    alignItems: 'center',
    gap: Spacing.four,
    marginTop: Spacing.five,
  },
  checkCircle: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: RemoraColors.successMuted,
    borderWidth: 1,
    borderColor: RemoraColors.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statusCopy: {
    alignItems: 'center',
    gap: Spacing.one,
  },
  centerText: {
    textAlign: 'center',
  },
});
