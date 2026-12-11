import { Redirect, router } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { OnboardingHero } from '@/components/onboarding/OnboardingHero';
import { AppText, PrimaryButton, ScreenContainer } from '@/components/ui';
import { RemoraColors, Spacing } from '@/constants/theme';
import { useAppStore } from '@/stores';

export default function WelcomeScreen() {
  const hasHydrated = useAppStore((state) => state.hasHydrated);
  const hasCompletedOnboarding = useAppStore(
    (state) => state.hasCompletedOnboarding
  );
  const completeOnboarding = useAppStore((state) => state.completeOnboarding);

  if (hasHydrated && hasCompletedOnboarding) {
    return <Redirect href="/(tabs)" />;
  }

  const handleGetStarted = () => {
    completeOnboarding();
    router.replace('/(tabs)');
  };

  return (
    <ScreenContainer edges={['top', 'bottom', 'left', 'right']}>
      <View style={styles.layout}>
        <View style={styles.brandRow}>
          <View style={styles.brandDot} />
          <AppText variant="sectionTitle">Remora</AppText>
        </View>

        <View style={styles.centerBlock}>
          <OnboardingHero />

          <View style={styles.copyBlock}>
            <AppText variant="hero" style={styles.title}>
              Your TV. Your Control.
            </AppText>
            <AppText
              variant="body"
              tone="secondary"
              style={styles.subtitle}
            >
              One remote for every screen in your home — Android TV, Samsung
              Tizen, LG webOS and Infrared receivers.
            </AppText>
          </View>
        </View>

        <View style={styles.footer}>
          <PrimaryButton
            label="Get Started"
            onPress={handleGetStarted}
            fullWidth
          />
          <AppText variant="caption" tone="secondary" style={styles.note}>
            Local-first configuration · No account required
          </AppText>
        </View>
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  layout: {
    flex: 1,
    justifyContent: 'space-between',
    paddingVertical: Spacing.three,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
  },
  brandDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: RemoraColors.accent,
  },
  centerBlock: {
    alignItems: 'center',
    gap: Spacing.five,
    paddingHorizontal: Spacing.two,
  },
  copyBlock: {
    alignItems: 'center',
    gap: Spacing.sm,
  },
  title: {
    textAlign: 'center',
  },
  subtitle: {
    textAlign: 'center',
    maxWidth: 320,
  },
  footer: {
    gap: Spacing.sm,
    alignItems: 'center',
  },
  note: {
    textAlign: 'center',
  },
});
