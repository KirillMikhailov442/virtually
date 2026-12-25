import { rootRoute } from './root-route';
import { createRoute, redirect } from '@tanstack/react-router';
import { getDefaultStore } from 'jotai';

import { RoutePath } from '@shared/config';
import { RouteError, RoutePending } from '@shared/ui';

import { restoreSession, sessionAtom } from '@entities/session';

import { CheckEmailPage } from '@pages/check-email';

export const checkEmailRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: RoutePath.CheckEmail,
  beforeLoad: async () => {
    await restoreSession();

    const session = getDefaultStore().get(sessionAtom);

    if (session.isAuthorized && session.user?.isConfirmedEmail === true) {
      throw redirect({ to: RoutePath.Dashboard, replace: true });
    }
  },
  pendingComponent: RoutePending,
  errorComponent: RouteError,
  component: CheckEmailPage,
});
