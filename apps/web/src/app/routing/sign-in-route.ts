import { requireGuestGuard } from './guards';
import { rootRoute } from './root-route';
import { createRoute } from '@tanstack/react-router';

import { RoutePath } from '@shared/config';
import { RouteError, RoutePending } from '@shared/ui';

import { SignInPage } from '@pages/sign-in';

export const signInRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: RoutePath.SignIn,
  beforeLoad: () => requireGuestGuard(),
  pendingComponent: RoutePending,
  errorComponent: RouteError,
  component: SignInPage,
});
