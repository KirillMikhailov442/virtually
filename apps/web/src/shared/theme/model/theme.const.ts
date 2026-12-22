export enum Theme {
  Dark = 'dark',
  Light = 'light',
  System = 'system',
}

export const THEME_STORAGE_KEY = 'virtually:theme';

export const DEFAULT_THEME: Theme = Theme.System;
