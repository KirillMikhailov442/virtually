import { redirect } from '@tanstack/react-router';
import { getDefaultStore } from 'jotai';

import { RoutePath } from '@shared/config';

import { restoreSession, sessionAtom } from '@entities/session';

export const requireGuestGuard = async (): Promise<void> => {
  await restoreSession();

  const session = getDefaultStore().get(sessionAtom);

  if (!session.isAuthorized) {
    return;
  }

  if (session.user !== null && !session.user.isConfirmedEmail) {
    throw redirect({ to: RoutePath.CheckEmail, replace: true });
  }

  throw redirect({ to: RoutePath.Dashboard, replace: true });
};
