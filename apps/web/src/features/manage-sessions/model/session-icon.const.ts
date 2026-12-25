import type { ISessionIconRule } from '../types';

import {
  AndroidIcon,
  AppleIcon,
  BrowserChromeIcon,
  BrowserFirefoxIcon,
  BrowserSafariIcon,
  LinuxIcon,
  WindowsIcon,
} from '@shared/icons';

export enum SessionIconTone {
  Chrome = 'chrome',
  Firefox = 'firefox',
  Safari = 'safari',
  Apple = 'apple',
  Windows = 'windows',
  Android = 'android',
  Linux = 'linux',
}

export const SESSION_BROWSER_ICON_RULES: readonly ISessionIconRule[] = [
  {
    pattern: /firefox|fxios|floorp|librewolf|waterfox|zen/i,
    icon: BrowserFirefoxIcon,
    tone: SessionIconTone.Firefox,
  },
  {
    pattern: /chrome|chromium|crios|edge|edg\/|opera|opr\/|brave|vivaldi|yandex|yabrowser|samsung|silk|arc|whale/i,
    icon: BrowserChromeIcon,
    tone: SessionIconTone.Chrome,
  },
  {
    pattern: /safari/i,
    icon: BrowserSafariIcon,
    tone: SessionIconTone.Safari,
  },
];

export const SESSION_OS_ICON_RULES: readonly ISessionIconRule[] = [
  {
    pattern: /mac|ios|ipad|iphone/i,
    icon: AppleIcon,
    tone: SessionIconTone.Apple,
  },
  {
    pattern: /windows/i,
    icon: WindowsIcon,
    tone: SessionIconTone.Windows,
  },
  {
    pattern: /android/i,
    icon: AndroidIcon,
    tone: SessionIconTone.Android,
  },
  {
    pattern: /linux|ubuntu|debian|fedora/i,
    icon: LinuxIcon,
    tone: SessionIconTone.Linux,
  },
];
