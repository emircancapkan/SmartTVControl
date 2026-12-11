import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { PlatformOptionCard } from '@/components/devices/PlatformOptionCard';
import { AppHeader, ScreenContainer } from '@/components/ui';
import { TV_PLATFORMS } from '@/constants/platforms';
import { Spacing } from '@/constants/theme';
import type { PlatformCatalogItem } from '@/types';

export default function AddTvPlatformScreen() {
  const handleSelectPlatform = (item: PlatformCatalogItem) => {
    router.push({
      pathname: '/add-tv/setup',
      params: { platform: item.platform },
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
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  list: {
    gap: Spacing.sm,
  },
});
