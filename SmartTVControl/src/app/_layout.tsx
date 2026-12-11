import { Stack, ThemeProvider } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { SQLiteProvider, useSQLiteContext } from 'expo-sqlite';
import { StatusBar } from 'expo-status-bar';
import { useEffect, type ReactNode } from 'react';
import { StyleSheet } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { NavigationDarkTheme, RemoraColors } from '@/constants/theme';
import { DATABASE_NAME, initializeDatabase } from '@/db';
import { useAppStore, useDeviceStore, useRemoteUIStore } from '@/stores';

SplashScreen.preventAutoHideAsync();

function AppBootstrap({ children }: { children: ReactNode }) {
  const db = useSQLiteContext();
  const hasHydrated = useAppStore((state) => state.hasHydrated);
  const defaultNavigationMode = useAppStore(
    (state) => state.defaultNavigationMode
  );
  const hydrateFromDatabase = useDeviceStore(
    (state) => state.hydrateFromDatabase
  );
  const isDbInitialized = useDeviceStore((state) => state.isInitialized);
  const setNavigationMode = useRemoteUIStore(
    (state) => state.setNavigationMode
  );

  useEffect(() => {
    void hydrateFromDatabase(db);
  }, [db, hydrateFromDatabase]);

  useEffect(() => {
    if (hasHydrated) {
      setNavigationMode(defaultNavigationMode);
    }
  }, [hasHydrated, defaultNavigationMode, setNavigationMode]);

  useEffect(() => {
    if (hasHydrated && isDbInitialized) {
      void SplashScreen.hideAsync();
    }
  }, [hasHydrated, isDbInitialized]);

  return <>{children}</>;
}

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={styles.root}>
      <SafeAreaProvider>
        <SQLiteProvider
          databaseName={DATABASE_NAME}
          onInit={initializeDatabase}
          onError={(error) => {
            console.warn('[Remora] SQLite initialization error:', error);
            void SplashScreen.hideAsync();
          }}
        >
          <AppBootstrap>
            <ThemeProvider value={NavigationDarkTheme}>
              <StatusBar style="light" />
              <Stack
                screenOptions={{
                  headerShown: false,
                  contentStyle: { backgroundColor: RemoraColors.background },
                }}
              >
                <Stack.Screen name="index" />
                <Stack.Screen name="(tabs)" />
                <Stack.Screen
                  name="add-tv"
                  options={{ presentation: 'modal' }}
                />
              </Stack>
            </ThemeProvider>
          </AppBootstrap>
        </SQLiteProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: RemoraColors.background,
  },
});
