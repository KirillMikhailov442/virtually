import { queryClient } from '../providers/query-provider';
import { checkEmailRoute } from './check-email-route';
import { confirmEmailRoute } from './confirm-email-route';
import { dashboardRoute } from './dashboard-route';
import { lobbyRoute } from './lobby-route';
import { roomsRoute } from './rooms-route';
import { rootRoute } from './root-route';
import { signInRoute } from './sign-in-route';
import { signUpRoute } from './sign-up-route';
import { createRouter } from '@tanstack/react-router';
import { getDefaultStore } from 'jotai';

import { setSessionExpiredHandler } from '@shared/api';
import { RoutePath } from '@shared/config';

import { resetSessionAtom } from '@entities/session';

const routeTree = rootRoute.addChildren([
  dashboardRoute,
  signUpRoute,
  signInRoute,
  checkEmailRoute,
  confirmEmailRoute,
  lobbyRoute,
  roomsRoute,
]);

export const router = createRouter({
  routeTree,
  basepath: import.meta.env.BASE_URL.replace(/\/$/, ''),
  context: { queryClient },
  defaultPreload: 'intent',
});

setSessionExpiredHandler(() => {
  getDefaultStore().set(resetSessionAtom);
  queryClient.clear();
  void router.navigate({ to: RoutePath.SignIn });
});

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}
