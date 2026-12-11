import { ActivityIndicator, Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui';
import { RemoraColors, Spacing } from '@/constants/theme';
import type { DiscoveredTVPreview } from '@/types';

export interface PairingStepViewProps {
  device: DiscoveredTVPreview;
  prompted?: boolean;
  error?: string | null;
  onRetry?: () => void;
  onCancel: () => void;
}

export function PairingStepView({
  device,
  prompted = false,
  error = null,
  onRetry,
  onCancel,
}: PairingStepViewProps) {
  return (
    <View style={styles.container}>
      <View style={styles.headerCopy}>
        <AppText variant="title">{`Connecting to ${device.name}`}</AppText>
        <AppText variant="body" tone="secondary">
          {device.connectionType === 'ir'
            ? 'Preparing the infrared control profile for your television.'
            : 'Completing the pairing handshake over your local network.'}
        </AppText>
      </View>

      <View style={styles.centerStage}>
        <View style={styles.badge}>
          {error ? null : (
            <ActivityIndicator size="large" color={RemoraColors.accent} />
          )}
        </View>

        <View style={styles.statusCopy}>
          <AppText variant="sectionTitle" style={styles.centerText}>
            {error
              ? 'Connection failed'
              : prompted
                ? 'Accept the request on your TV'
                : 'Waiting for handshake'}
          </AppText>
          {error ? (
            <AppText variant="caption" tone="danger" style={styles.centerText}>
              {error}
            </AppText>
          ) : null}
          <AppText variant="caption" tone="secondary" style={styles.centerText}>
            {`${device.brand} · ${device.model}`}
          </AppText>
        </View>

        {error && onRetry ? (
          <Pressable
            onPress={onRetry}
            hitSlop={12}
            style={({ pressed }) => [styles.cancelButton, pressed && styles.pressed]}
            accessibilityRole="button"
          >
            <AppText variant="bodyMedium" tone="accent">
              Try again
            </AppText>
          </Pressable>
        ) : null}

        <Pressable
          onPress={onCancel}
          hitSlop={12}
          style={({ pressed }) => [styles.cancelButton, pressed && styles.pressed]}
          accessibilityRole="button"
          accessibilityLabel="Cancel pairing"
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
  badge: {
    width: 84,
    height: 84,
    borderRadius: 42,
    backgroundColor: RemoraColors.surface,
    borderWidth: 1,
    borderColor: RemoraColors.border,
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
  cancelButton: {
    paddingHorizontal: Spacing.four,
    paddingVertical: Spacing.two,
  },
  pressed: {
    opacity: 0.7,
  },
});
