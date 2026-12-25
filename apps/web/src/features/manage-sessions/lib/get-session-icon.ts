import { SESSION_BROWSER_ICON_RULES, SESSION_OS_ICON_RULES } from '../model/session-icon.const';
import type { ISessionIconMatch } from '../types';

export const getSessionIcon = (browser: string | null, os: string | null): ISessionIconMatch | null => {
  const browserRule = SESSION_BROWSER_ICON_RULES.find(({ pattern }) => pattern.test(browser ?? ''));

  if (browserRule !== undefined) {
    return { icon: browserRule.icon, tone: browserRule.tone };
  }

  const osRule = SESSION_OS_ICON_RULES.find(({ pattern }) => pattern.test(os ?? ''));

  if (osRule !== undefined) {
    return { icon: osRule.icon, tone: osRule.tone };
  }

  return null;
};
