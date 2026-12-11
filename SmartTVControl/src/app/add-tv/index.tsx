import { router } from 'expo-router';
import { Plus, Tv } from 'lucide-react-native';
import { StyleSheet, View } from 'react-native';

import { PlatformOptionCard } from '@/components/devices/PlatformOptionCard';
import { AppHeader, AppText, PrimaryButton, ScreenContainer, SurfaceCard } from '@/components/ui';
import { TV_PLATFORMS } from '@/constants/platforms';
import { Radius, RemoraColors, Spacing } from '@/constants/theme';
import type { PlatformCatalogItem } from '@/types';

export default function AddTvPlatformScreen() {
  const handleSelectPlatform = (item: PlatformCatalogItem) => {
    router.push({
      pathname: '/add-tv/setup',
      params: { platform: item.platform },
    });
  };

  const handleAddManualIp = () => {
    router.push({
      pathname: '/add-tv/setup',
      params: { mode: 'manual-ip', platform: 'android_tv' },
    });
  };

  return (
    <ScreenContainer scrollable edges={['top', 'bottom', 'left', 'right']}>
      <AppHeader
        overline="ADD TV"
        title="Choose your TV"
        subtitle="Pick the platform that matches the television you want to control."
        onBackPress={() => router.back()}
      />

      <View style={styles.list}>
        {TV_PLATFORMS.map((item) => (
          <PlatformOptionCard
            key={item.platform}
            item={item}
            onPress={handleSelectPlatform}
          />
        ))}
      </View>

      <SurfaceCard variant="surface" padding="three" style={styles.manualIpCard}>
        <View style={styles.manualIpRow}>
          <View style={styles.manualIpIconBox}>
            <Plus size={20} color={RemoraColors.accent} />
          </View>
          <View style={styles.manualIpCopy}>
            <AppText variant="sectionTitle">Enter IP address manually</AppText>
            <AppText variant="caption" tone="secondary">
              Add a television by its local network IP address.
            </AppText>
          </View>
          <View style={styles.manualIpCta}>
            <AppText variant="caption" tone="primary" style={styles.ctaText}>
              Add by IP
            </AppText>
            <Tv size={14} color={RemoraColors.accent} />
          </View>
        </View>
      </SurfaceCard>

      <PrimaryButton
        label="Enter IP address manually"
        onPress={handleAddManualIp}
        fullWidth
        style={styles.manualIpButton}
      />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  list: {
    gap: Spacing.sm,
  },
  manualIpCard: {
    marginTop: Spacing.three,
  },
  manualIpRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  manualIpIconBox: {
    width: 44,
    height: 44,
    borderRadius: Radius.md,
    backgroundColor: RemoraColors.elevated,
    borderWidth: 1,
    borderColor: RemoraColors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  manualIpCopy: {
    flex: 1,
    gap: 2,
  },
  manualIpCta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.one,
  },
  ctaText: {
    fontWeight: '600',
  },
  manualIpButton: {
    marginTop: Spacing.sm,
    backgroundColor: RemoraColors.background,
  },
});
