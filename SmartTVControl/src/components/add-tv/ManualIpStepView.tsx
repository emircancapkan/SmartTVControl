import { ChevronRight, Tv } from 'lucide-react-native';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';
import { useState } from 'react';

import {
  AppText,
  PrimaryButton,
  SurfaceCard,
} from '@/components/ui';
import { TV_PLATFORMS } from '@/constants/platforms';
import { Radius, RemoraColors, Spacing } from '@/constants/theme';
import { discoveryService } from '@/services/discovery/discoveryService';
import type { PlatformCatalogItem, TVPlatform } from '@/types';

export interface ManualIpStepViewProps {
  platform?: TVPlatform;
  onDeviceFound: (ipAddress: string, platform: TVPlatform) => void;
  onCancel: () => void;
}

export function ManualIpStepView({
  platform: initialPlatform,
  onDeviceFound,
  onCancel,
}: ManualIpStepViewProps) {
  const [platform, setPlatform] = useState<TVPlatform | null>(
    initialPlatform ?? null
  );
  const [ipAddress, setIpAddress] = useState('');
  const [isProbing, setIsProbing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [foundDevice, setFoundDevice] = useState<{
    ipAddress: string;
    brand: string;
    model: string;
  } | null>(null);

  const isReadyToProbe =
    Boolean(platform) &&
    ipAddress.trim().length > 0 &&
    !isProbing &&
    !foundDevice;

  const connectionText = platform === 'infrared' ? 'IR Blaster' : 'Wi-Fi';

  const handleProbe = async () => {
    if (!platform) {
      return;
    }
    const trimmed = ipAddress.trim();
    setError(null);
    setFoundDevice(null);
    setIsProbing(true);

    try {
      const device = await discoveryService.probeIpAddress(trimmed, platform);
      if (!device || !device.reachable) {
        setError('No television responded at that IP address.');
        setIsProbing(false);
        return;
      }

      setFoundDevice({
        ipAddress: device.ipAddress ?? trimmed,
        brand: device.brand,
        model: device.model,
      });
    } catch {
      setError('Unable to reach the television. Check the IP and try again.');
    } finally {
      setIsProbing(false);
    }
  };

  const handleContinue = () => {
    if (platform && foundDevice) {
      onDeviceFound(foundDevice.ipAddress, platform);
    }
  };

  const platformChips = platform ? null : (
    <View style={styles.chipsWrap}>
      {TV_PLATFORMS.map((item) => {
        const isSelected = initialPlatform === item.platform || platform === item.platform;
        return (
          <Pressable
            key={item.platform}
            onPress={() => setPlatform(item.platform)}
            style={({ pressed }) => [
              styles.chip,
              isSelected && styles.chipSelected,
              pressed && styles.pressed,
            ]}
            accessibilityRole="button"
            accessibilityState={{ selected: isSelected }}
          >
            <View style={styles.chipRow}>
              {isSelected ? (
                <ChevronRight size={14} color={RemoraColors.accent} />
              ) : null}
              <AppText
                variant="caption"
                tone={isSelected ? 'accent' : 'secondary'}
                style={isSelected ? styles.chipTextSelected : undefined}
              >
                {item.title}
              </AppText>
            </View>
          </Pressable>
        );
      })}
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.headerCopy}>
        <AppText variant="title">Enter TV IP address</AppText>
        <AppText variant="body" tone="secondary">
          {platform === 'infrared'
            ? 'Infrared TVs are controlled over IR and do not require an IP address.'
            : 'Enter the local IP address of your television (e.g. 192.168.1.24).'}
        </AppText>
      </View>

      {platformChips}

      {!platform && (
        <AppText
          variant="caption"
          tone="secondary"
          style={styles.platformHint}
        >
          Select the television platform to check the correct control ports.
        </AppText>
      )}

      {platform && (
        <>
          <SurfaceCard variant="surface" padding="three" style={styles.infoPill}>
            <AppText variant="caption" tone="secondary">
              {`Scanning ${connectionText} ports for ${platform === 'infrared' ? 'an IR receiver' : 'the television'}.`}
            </AppText>
          </SurfaceCard>

          <View style={styles.fieldGroup}>
            <AppText variant="caption" tone="secondary">
              IP address
            </AppText>
            <TextInput
              value={ipAddress}
              onChangeText={setIpAddress}
              placeholder="192.168.1.24"
              placeholderTextColor={RemoraColors.textSecondary}
              selectionColor={RemoraColors.accent}
              style={styles.input}
              returnKeyType="done"
              autoCorrect={false}
              keyboardType="numbers-punctuation"
              maxLength={15}
            />
          </View>

          {error && (
            <View style={styles.errorBanner}>
              <AppText variant="caption" tone="danger" style={styles.errorText}>
                {error}
              </AppText>
            </View>
          )}

          {foundDevice ? (
            <View style={styles.foundCard}>
              <AppText variant="sectionTitle">{foundDevice.brand}</AppText>
              <AppText variant="caption" tone="secondary">
                {foundDevice.model} · {connectionText}
              </AppText>
            </View>
          ) : null}

          <View style={styles.buttonRow}>
            <PrimaryButton
              label={isProbing ? 'Checking…' : 'Discover TV'}
              onPress={handleProbe}
              disabled={!isReadyToProbe}
              loading={isProbing}
              fullWidth
            />
            {foundDevice && platform ? (
              <PrimaryButton
                label="Continue"
                onPress={handleContinue}
                variant="secondary"
                fullWidth
                style={styles.continueButton}
              />
            ) : null}
          </View>
        </>
      )}

      <Pressable
        onPress={onCancel}
        hitSlop={12}
        style={styles.cancelLink}
        accessibilityRole="button"
        accessibilityLabel="Cancel"
      >
        <AppText variant="caption" tone="secondary">
          Cancel
        </AppText>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: Spacing.three,
  },
  headerCopy: {
    gap: Spacing.two,
  },
  chipsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.two,
    marginBottom: -Spacing.one,
  },
  chip: {
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two,
    borderRadius: Radius.pill,
    borderWidth: 1,
    borderColor: RemoraColors.border,
    backgroundColor: RemoraColors.surface,
  },
  chipSelected: {
    borderColor: RemoraColors.accent,
    backgroundColor: RemoraColors.accentMuted,
  },
  chipRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
  },
  chipTextSelected: {
    fontWeight: '600',
  },
  platformHint: {
    textAlign: 'center',
    marginBottom: Spacing.one,
  },
  infoPill: {
    borderRadius: Radius.lg,
    paddingVertical: Spacing.sm,
    alignSelf: 'center',
    width: '100%',
  },
  fieldGroup: {
    gap: Spacing.two,
  },
  input: {
    minHeight: 48,
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: RemoraColors.border,
    backgroundColor: RemoraColors.surface,
    paddingHorizontal: Spacing.three,
    color: RemoraColors.textPrimary,
    fontSize: 15,
  },
  errorBanner: {
    marginHorizontal: -Spacing.three,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.sm,
    backgroundColor: RemoraColors.dangerMuted,
    borderBottomWidth: 1,
    borderBottomColor: RemoraColors.danger,
  },
  errorText: {
    textAlign: 'center',
  },
  foundCard: {
    alignItems: 'center',
    gap: Spacing.one,
    paddingVertical: Spacing.three,
  },
  buttonRow: {
    gap: Spacing.two,
    marginTop: Spacing.one,
  },
  continueButton: {
    backgroundColor: RemoraColors.background,
    borderColor: RemoraColors.border,
  },
  cancelLink: {
    alignSelf: 'center',
    marginTop: Spacing.one,
  },
});
