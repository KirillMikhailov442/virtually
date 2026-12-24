import { rootRoute } from './root-route';
import { createRoute } from '@tanstack/react-router';

import { RoutePath } from '@shared/config';
import { RouteError, RoutePending } from '@shared/ui';

import { CheckEmailPage, checkEmailSearchSchema } from '@pages/check-email';

export const checkEmailRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: RoutePath.CheckEmail,
  validateSearch: (search) => checkEmailSearchSchema.parse(search),
  pendingComponent: RoutePending,
  errorComponent: RouteError,
  component: CheckEmailPage,
});
