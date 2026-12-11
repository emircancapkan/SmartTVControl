import { Stack } from 'expo-router';

import { RemoraColors } from '@/constants/theme';

export default function AddTvLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: RemoraColors.background },
      }}
    >
      <Stack.Screen name="index" />
      <Stack.Screen name="setup" />
    </Stack>
  );
}
