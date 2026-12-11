import type {
  CreateAppShortcutInput,
  DiscoveredTVPreview,
  PlatformCatalogItem,
  TVPlatform,
} from '@/types';

export const TV_PLATFORMS: PlatformCatalogItem[] = [
  {
    platform: 'android_tv',
    categoryLabel: 'SMART TV',
    title: 'Android TV / Google TV',
    description: 'Sony, TCL, Hisense, Philips and Chromecast with Google TV.',
    connectionType: 'wifi',
    connectionBadge: 'Wi-Fi',
    defaultBrand: 'Google TV',
  },
  {
    platform: 'samsung_tizen',
    categoryLabel: 'SMART TV',
    title: 'Samsung Smart TV',
    description: 'Samsung smart televisions from 2016 onwards.',
    connectionType: 'wifi',
    connectionBadge: 'Wi-Fi',
    defaultBrand: 'Samsung',
  },
  {
    platform: 'lg_webos',
    categoryLabel: 'SMART TV',
    title: 'LG Smart TV',
    description: 'LG OLED and UHD televisions running webOS.',
    connectionType: 'wifi',
    connectionBadge: 'Wi-Fi',
    defaultBrand: 'LG',
  },
  {
    platform: 'infrared',
    categoryLabel: 'INFRARED',
    title: 'Infrared TV',
    description: 'Any television with a line-of-sight IR receiver.',
    connectionType: 'ir',
    connectionBadge: 'IR BLASTER',
    defaultBrand: 'Universal IR',
  },
];

export const PLATFORM_LABEL_MAP: Record<TVPlatform, string> = {
  android_tv: 'Android TV / Google TV',
  samsung_tizen: 'Samsung Smart TV',
  lg_webos: 'LG Smart TV',
  infrared: 'Infrared TV',
};

export const PLATFORM_SHORT_LABEL_MAP: Record<TVPlatform, string> = {
  android_tv: 'Android TV',
  samsung_tizen: 'Samsung Tizen',
  lg_webos: 'LG webOS',
  infrared: 'Infrared',
};

export const ROOM_OPTIONS = [
  'Living Room',
  'Bedroom',
  'Kitchen',
  'Office',
  'Studio',
  'Guest Room',
] as const;

export const DISCOVERED_TV_PREVIEWS: Record<TVPlatform, DiscoveredTVPreview[]> = {
  android_tv: [
    {
      id: 'preview_bravia_a80l',
      name: 'BRAVIA XR A80L',
      brand: 'Sony',
      model: 'XR-55A80L',
      ipAddress: '192.168.1.24',
      platform: 'android_tv',
      connectionType: 'wifi',
      reachable: true,
    },
    {
      id: 'preview_chromecast_gtv',
      name: 'Chromecast with Google TV',
      brand: 'Google',
      model: 'HD-4K',
      ipAddress: '192.168.1.31',
      platform: 'android_tv',
      connectionType: 'wifi',
      reachable: true,
    },
    {
      id: 'preview_tcl_qm8',
      name: 'TCL QM8',
      brand: 'TCL',
      model: '65QM850G',
      ipAddress: '192.168.1.44',
      platform: 'android_tv',
      connectionType: 'wifi',
      reachable: false,
    },
  ],
  samsung_tizen: [
    {
      id: 'preview_samsung_s90c',
      name: 'Samsung S90C OLED',
      brand: 'Samsung',
      model: 'QN55S90C',
      ipAddress: '192.168.1.52',
      platform: 'samsung_tizen',
      connectionType: 'wifi',
      reachable: true,
    },
    {
      id: 'preview_samsung_frame',
      name: 'The Frame 65"',
      brand: 'Samsung',
      model: 'LS03B',
      ipAddress: '192.168.1.63',
      platform: 'samsung_tizen',
      connectionType: 'wifi',
      reachable: true,
    },
  ],
  lg_webos: [
    {
      id: 'preview_lg_c3',
      name: 'LG OLED C3',
      brand: 'LG',
      model: 'OLED55C3',
      ipAddress: '192.168.1.71',
      platform: 'lg_webos',
      connectionType: 'wifi',
      reachable: true,
    },
    {
      id: 'preview_lg_g3',
      name: 'LG OLED G3',
      brand: 'LG',
      model: 'OLED65G3',
      ipAddress: '192.168.1.78',
      platform: 'lg_webos',
      connectionType: 'wifi',
      reachable: false,
    },
  ],
  infrared: [
    {
      id: 'preview_ir_universal',
      name: 'Living Room IR TV',
      brand: 'Universal IR',
      model: 'NEC-38kHz',
      ipAddress: null,
      platform: 'infrared',
      connectionType: 'ir',
      reachable: true,
    },
    {
      id: 'preview_ir_legacy',
      name: 'Bedroom IR Display',
      brand: 'Philips IR',
      model: 'RC6-IR',
      ipAddress: null,
      platform: 'infrared',
      connectionType: 'ir',
      reachable: true,
    },
  ],
};

export const DEFAULT_APP_SHORTCUTS: CreateAppShortcutInput[] = [
  {
    id: 'shortcut_netflix',
    label: 'Netflix',
    appId: 'netflix',
    iconKey: 'N',
    accentColor: '#E50914',
    sortOrder: 0,
  },
  {
    id: 'shortcut_youtube',
    label: 'YouTube',
    appId: 'youtube',
    iconKey: 'YT',
    accentColor: '#FF0000',
    sortOrder: 1,
  },
  {
    id: 'shortcut_prime',
    label: 'Prime Video',
    appId: 'prime_video',
    iconKey: 'P',
    accentColor: '#00A8E1',
    sortOrder: 2,
  },
  {
    id: 'shortcut_disney',
    label: 'Disney+',
    appId: 'disney_plus',
    iconKey: 'D+',
    accentColor: '#113CCF',
    sortOrder: 3,
  },
  {
    id: 'shortcut_apple_tv',
    label: 'Apple TV',
    appId: 'apple_tv',
    iconKey: 'TV',
    accentColor: '#F1F4F7',
    sortOrder: 4,
  },
];
