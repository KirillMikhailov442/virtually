import { redirect } from '@tanstack/react-router';
import { getDefaultStore } from 'jotai';

import { RoutePath } from '@shared/config';

import { restoreSession, sessionAtom } from '@entities/session';

export const requireAuthGuard = async (): Promise<void> => {
  await restoreSession();

  const session = getDefaultStore().get(sessionAtom);

  if (!session.isAuthorized) {
    throw redirect({ to: RoutePath.SignIn, replace: true });
  }

  if (session.user !== null && !session.user.isConfirmedEmail) {
    throw redirect({ to: RoutePath.CheckEmail, replace: true });
  }
};
