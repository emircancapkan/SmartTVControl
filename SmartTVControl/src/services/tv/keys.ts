export type RemoteKey =
  | 'up' | 'down' | 'left' | 'right' | 'ok'
  | 'home' | 'back' | 'menu' | 'settings'
  | 'vol_up' | 'vol_down' | 'mute'
  | 'ch_up' | 'ch_down' | 'ch_list'
  | 'play' | 'prev' | 'next' | 'power';

/** Samsung Tizen remote key codes (samsung.remote.control). */
export const SAMSUNG_KEYS: Record<RemoteKey, string> = {
  up: 'KEY_UP', down: 'KEY_DOWN', left: 'KEY_LEFT', right: 'KEY_RIGHT', ok: 'KEY_ENTER',
  home: 'KEY_HOME', back: 'KEY_RETURN', menu: 'KEY_MENU', settings: 'KEY_MENU',
  vol_up: 'KEY_VOLUP', vol_down: 'KEY_VOLDOWN', mute: 'KEY_MUTE',
  ch_up: 'KEY_CHUP', ch_down: 'KEY_CHDOWN', ch_list: 'KEY_CH_LIST',
  play: 'KEY_PLAY', prev: 'KEY_REWIND', next: 'KEY_FF', power: 'KEY_POWER',
};

/** LG webOS pointer-socket button names. */
export const LG_BUTTONS: Partial<Record<RemoteKey, string>> = {
  up: 'UP', down: 'DOWN', left: 'LEFT', right: 'RIGHT', ok: 'ENTER',
  home: 'HOME', back: 'BACK', menu: 'MENU', settings: 'MENU',
  ch_up: 'CHANNELUP', ch_down: 'CHANNELDOWN', ch_list: 'LIST',
  play: 'PLAY', prev: 'REWIND', next: 'FASTFORWARD',
};

/** LG webOS app ids for the default shortcuts. */
export const LG_APP_IDS: Record<string, string> = {
  netflix: 'netflix',
  youtube: 'youtube.leanback.v4',
  prime_video: 'amazon',
  disney_plus: 'com.disney.disneyplus-prod',
  apple_tv: 'com.apple.appletv',
};

/** Samsung Tizen app ids for the default shortcuts. */
export const SAMSUNG_APP_IDS: Record<string, string> = {
  netflix: '3201907018807',
  youtube: '111299001912',
  prime_video: '3201910019365',
  disney_plus: '3201901017640',
  apple_tv: '3201807016597',
};
