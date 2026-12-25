import { DEVICE_TYPE_KEYWORDS, SESSION_TITLE_SEPARATOR } from '../model/session-title.const';
import type { TFunction } from 'i18next';

import type { ISessionResponse } from '@entities/session';

const includesAnyKeyword = (value: string, keywords: readonly string[]): boolean =>
  keywords.some((keyword) => value.includes(keyword));

const getDeviceTypeLabel = (deviceType: string | null, t: TFunction): string | null => {
  if (deviceType === null) {
    return null;
  }

  const value = deviceType.trim();

  if (value === '') {
    return null;
  }

  const normalized = value.toLowerCase();

  if (includesAnyKeyword(normalized, DEVICE_TYPE_KEYWORDS.desktop)) {
    return t('sessions.deviceDesktop');
  }

  if (includesAnyKeyword(normalized, DEVICE_TYPE_KEYWORDS.tablet)) {
    return t('sessions.deviceTablet');
  }

  if (includesAnyKeyword(normalized, DEVICE_TYPE_KEYWORDS.mobile)) {
    return t('sessions.deviceMobile');
  }

  return value;
};

export const getSessionTitle = (session: ISessionResponse, t: TFunction): string => {
  const browser = session.browser?.trim() ?? '';
  const deviceType = getDeviceTypeLabel(session.deviceType, t);
  const os = session.os?.trim() ?? '';

  if (browser === '' && deviceType === null && os === '') {
    return t('sessions.unknownDevice');
  }

  const browserLabel = browser === '' ? t('sessions.unknownBrowser') : browser;
  const baseTitle = deviceType === null ? browserLabel : `${browserLabel}${SESSION_TITLE_SEPARATOR}${deviceType}`;

  if (os === '') {
    return baseTitle;
  }

  return `${baseTitle}${SESSION_TITLE_SEPARATOR}${os}`;
};
