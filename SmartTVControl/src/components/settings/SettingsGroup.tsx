import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { SectionHeader, SurfaceCard } from '@/components/ui';
import { Spacing } from '@/constants/theme';

export interface SettingsGroupProps {
  title: string;
  children: ReactNode;
}

export function SettingsGroup({ title, children }: SettingsGroupProps) {
  return (
    <View style={styles.container}>
      <SectionHeader title={title} uppercase />
      <SurfaceCard variant="surface" padding="none">
        {children}
      </SurfaceCard>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: Spacing.three,
  },
});
