import { requireAuthGuard } from './guards';
import { rootRoute } from './root-route';
import { createRoute } from '@tanstack/react-router';

import { RoutePath } from '@shared/config';
import { RouteError, RoutePending } from '@shared/ui';

import { roomsInfiniteQueryOptions } from '@entities/room';

import { DashboardPage, normalizeRoomsSearch, roomsSearchSchema, toRoomsQuery } from '@pages/dashboard';

export const dashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: RoutePath.Dashboard,
  validateSearch: roomsSearchSchema,
  beforeLoad: async ({ context, search }) => {
    await requireAuthGuard();
    void context.queryClient.prefetchInfiniteQuery(
      roomsInfiniteQueryOptions(toRoomsQuery(normalizeRoomsSearch(search))),
    );
  },
  pendingComponent: RoutePending,
  errorComponent: RouteError,
  component: DashboardPage,
});
