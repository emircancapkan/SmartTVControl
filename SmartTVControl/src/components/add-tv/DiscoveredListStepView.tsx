import { ChevronRight, RotateCw, Tv } from 'lucide-react-native';
import { useState } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';

import { AppText, PrimaryButton, SurfaceCard } from '@/components/ui';
import { Radius, RemoraColors, Spacing } from '@/constants/theme';
import type { DiscoveredTVPreview } from '@/types';

export interface DiscoveredListStepViewProps {
  devices: DiscoveredTVPreview[];
  onSelectDevice: (device: DiscoveredTVPreview) => void;
  onScanAgain: () => void;
  onManualConnect: (ip: string) => void;
}

export function DiscoveredListStepView({
  devices,
  onSelectDevice,
  onScanAgain,
  onManualConnect,
}: DiscoveredListStepViewProps) {
  const [manualIp, setManualIp] = useState('');
  const ipValid = /^(\d{1,3}\.){3}\d{1,3}$/.test(manualIp.trim());
  return (
    <View style={styles.container}>
      <View style={styles.headerCopy}>
        <AppText variant="title">Choose your TV</AppText>
        <AppText variant="body" tone="secondary">
          {devices.length === 0
            ? 'No televisions found. Make sure the TV is on and on the same Wi-Fi, or enter its IP below.'
            : `${devices.length} television${devices.length === 1 ? '' : 's'} found nearby. Select the one you want to control.`}
        </AppText>
      </View>

      <View style={styles.list}>
        {devices.map((device) => {
          const subtitleParts = [
            device.brand,
            device.model,
            device.ipAddress ?? 'IR Profile',
          ].filter(Boolean);

          return (
            <Pressable
              key={device.id}
              onPress={() => {
                if (device.reachable) {
                  onSelectDevice(device);
                }
              }}
              disabled={!device.reachable}
              style={({ pressed }) => [
                !device.reachable && styles.disabledItem,
                pressed && device.reachable && styles.pressed,
              ]}
              accessibilityRole="button"
              accessibilityState={{ disabled: !device.reachable }}
            >
              <SurfaceCard variant="surface" padding="three" style={styles.card}>
                <View style={styles.iconBox}>
                  <Tv
                    size={20}
                    color={
                      device.reachable
                        ? RemoraColors.accent
                        : RemoraColors.textSecondary
                    }
                  />
                </View>

                <View style={styles.copy}>
                  <AppText variant="bodyMedium" numberOfLines={1}>
                    {device.name}
                  </AppText>
                  <AppText variant="caption" tone="secondary" numberOfLines={1}>
                    {subtitleParts.join(' · ')}
                  </AppText>
                </View>

                {device.reachable ? (
                  <ChevronRight size={18} color={RemoraColors.textSecondary} />
                ) : (
                  <AppText variant="overline" tone="danger">
                    NO REPLY
                  </AppText>
                )}
              </SurfaceCard>
            </Pressable>
          );
        })}

        <SurfaceCard variant="surface" padding="three" style={styles.manualCard}>
          <AppText variant="bodyMedium">Can't see your TV?</AppText>
          <AppText variant="caption" tone="secondary">
            Enter the TV's IP address (TV Settings → Network → Wi-Fi details).
          </AppText>
          <TextInput
            value={manualIp}
            onChangeText={setManualIp}
            placeholder="192.168.1.50"
            placeholderTextColor={RemoraColors.textSecondary}
            keyboardType="numbers-and-punctuation"
            autoCapitalize="none"
            autoCorrect={false}
            style={styles.input}
          />
          <PrimaryButton
            label="Connect by IP"
            onPress={() => onManualConnect(manualIp.trim())}
            disabled={!ipValid}
            fullWidth
          />
        </SurfaceCard>

        <PrimaryButton
          label="Scan again"
          variant="secondary"
          onPress={onScanAgain}
          fullWidth
          leftIcon={<RotateCw size={16} color={RemoraColors.textPrimary} />}
          style={styles.scanAgainButton}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: Spacing.four,
  },
  headerCopy: {
    gap: Spacing.two,
  },
  list: {
    gap: Spacing.sm,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  iconBox: {
    width: 44,
    height: 44,
    borderRadius: Radius.md,
    backgroundColor: RemoraColors.elevated,
    borderWidth: 1,
    borderColor: RemoraColors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  copy: {
    flex: 1,
    gap: 2,
  },
  disabledItem: {
    opacity: 0.72,
  },
  pressed: {
    opacity: 0.8,
  },
  manualCard: { gap: Spacing.two },
  input: {
    height: 44,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: RemoraColors.border,
    backgroundColor: RemoraColors.background,
    color: RemoraColors.textPrimary,
    paddingHorizontal: Spacing.sm,
  },
  scanAgainButton: {
    marginTop: Spacing.one,
    backgroundColor: RemoraColors.background,
  },
});
