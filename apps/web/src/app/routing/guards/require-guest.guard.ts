import { redirect } from '@tanstack/react-router';
import { getDefaultStore } from 'jotai';

import { RoutePath } from '@shared/config';

import { restoreSession, sessionAtom } from '@entities/session';

export const requireGuestGuard = async (): Promise<void> => {
  await restoreSession();

  if (getDefaultStore().get(sessionAtom).isAuthorized) {
    throw redirect({ to: RoutePath.Dashboard, replace: true });
  }
};
