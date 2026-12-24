import { requireAuthGuard } from './guards';
import { rootRoute } from './root-route';
import { createRoute } from '@tanstack/react-router';

import { RoutePath } from '@shared/config';
import { getLocale } from '@shared/i18n';
import { RouteError, RoutePending } from '@shared/ui';

import { callsQueryOptions, DashboardPage } from '@pages/dashboard';

export const dashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: RoutePath.Dashboard,
  beforeLoad: async ({ context }) => {
    await requireAuthGuard();
    await context.queryClient.ensureQueryData(callsQueryOptions(getLocale()));
  },
  pendingComponent: RoutePending,
  errorComponent: RouteError,
  component: DashboardPage,
});
