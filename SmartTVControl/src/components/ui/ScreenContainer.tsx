import type { ReactNode } from 'react';
import { ScrollView, StyleSheet, View, type ViewStyle } from 'react-native';
import { SafeAreaView, type Edge } from 'react-native-safe-area-context';

import { BottomTabInset, MaxContentWidth, RemoraColors, Spacing } from '@/constants/theme';

export interface ScreenContainerProps {
  children: ReactNode;
  scrollable?: boolean;
  includeBottomTabInset?: boolean;
  edges?: Edge[];
  contentStyle?: ViewStyle;
}

export function ScreenContainer({
  children,
  scrollable = false,
  includeBottomTabInset = false,
  edges = ['top', 'left', 'right'],
  contentStyle,
}: ScreenContainerProps) {
  const bottomPadding = includeBottomTabInset
    ? BottomTabInset + Spacing.three
    : Spacing.four;

  if (scrollable) {
    return (
      <SafeAreaView style={styles.safeArea} edges={edges}>
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={[
            styles.scrollContent,
            { paddingBottom: bottomPadding },
            contentStyle,
          ]}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.inner}>{children}</View>
        </ScrollView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={edges}>
      <View
        style={[
          styles.nonScrollContent,
          { paddingBottom: bottomPadding },
          contentStyle,
        ]}
      >
        <View style={styles.innerFlex}>{children}</View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: RemoraColors.background,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: Spacing.three,
    paddingTop: Spacing.two,
    alignItems: 'center',
  },
  nonScrollContent: {
    flex: 1,
    paddingHorizontal: Spacing.three,
    paddingTop: Spacing.two,
    alignItems: 'center',
  },
  inner: {
    width: '100%',
    maxWidth: MaxContentWidth,
  },
  innerFlex: {
    flex: 1,
    width: '100%',
    maxWidth: MaxContentWidth,
  },
});
