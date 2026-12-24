import { rootRoute } from './root-route';
import { createRoute } from '@tanstack/react-router';

import { RoutePath } from '@shared/config';
import { RouteError, RoutePending } from '@shared/ui';

import { SignUpPage } from '@pages/sign-up';

export const signUpRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: RoutePath.SignUp,
  pendingComponent: RoutePending,
  errorComponent: RouteError,
  component: SignUpPage,
});
