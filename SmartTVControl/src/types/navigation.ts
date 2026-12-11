export const AppRoutes = {
  onboarding: '/',
  tabsRoot: '/(tabs)',
  home: '/(tabs)',
  remote: '/(tabs)/remote',
  devices: '/(tabs)/devices',
  settings: '/(tabs)/settings',
  addTv: '/add-tv',
} as const;

export type AppRoute = (typeof AppRoutes)[keyof typeof AppRoutes];
