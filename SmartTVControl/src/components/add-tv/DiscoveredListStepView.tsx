import { ChevronRight, RotateCw, Tv } from 'lucide-react-native';
import { Pressable, StyleSheet, View } from 'react-native';

import {
  AppText,
  EmptyStateCard,
  PrimaryButton,
  SurfaceCard,
} from '@/components/ui';
import { Radius, RemoraColors, Spacing } from '@/constants/theme';
import type { DiscoveredTVPreview } from '@/types';

export interface DiscoveredListStepViewProps {
  devices: DiscoveredTVPreview[];
  onSelectDevice: (device: DiscoveredTVPreview) => void;
  onScanAgain: () => void;
  onAddManualIp?: () => void;
}

export function DiscoveredListStepView({
  devices,
  onSelectDevice,
  onScanAgain,
  onAddManualIp,
}: DiscoveredListStepViewProps) {
  return (
    <View style={styles.container}>
      <View style={styles.headerCopy}>
        <AppText variant="title">Choose your TV</AppText>
        <AppText variant="body" tone="secondary">
          Select the television you want to control.
        </AppText>
      </View>

      {devices.length === 0 ? (
        <View style={styles.emptyWrap}>
          <EmptyStateCard
            icon={<Tv size={24} color={RemoraColors.textSecondary} />}
            title="No TVs found"
            description="No televisions responded on your local network. Make sure the TV is switched on and connected to the same Wi-Fi as your phone."
            actionLabel="Scan again"
            onActionPress={onScanAgain}
            fullWidthButton={false}
          />
          {onAddManualIp ? (
            <PrimaryButton
              label="Enter IP address manually"
              variant="secondary"
              onPress={onAddManualIp}
              fullWidth
              style={styles.manualIpButton}
            />
          ) : null}
        </View>
      ) : (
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

          <PrimaryButton
            label="Scan again"
            variant="secondary"
            onPress={onScanAgain}
            fullWidth
            leftIcon={<RotateCw size={16} color={RemoraColors.textPrimary} />}
            style={styles.scanAgainButton}
          />
        </View>
      )}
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
  emptyWrap: {
    gap: Spacing.three,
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
  scanAgainButton: {
    marginTop: Spacing.one,
    backgroundColor: RemoraColors.background,
  },
  manualIpButton: {
    marginTop: Spacing.one,
  },
});
