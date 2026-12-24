import { requireAuthGuard } from './guards';
import { rootRoute } from './root-route';
import { createRoute } from '@tanstack/react-router';

import { RoutePath } from '@shared/config';
import { RouteError, RoutePending } from '@shared/ui';

import { RoomPage, roomParamsSchema, roomSearchSchema } from '@pages/room';

export const roomsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: RoutePath.Rooms,
  params: {
    parse: (raw) => roomParamsSchema.parse(raw),
    stringify: (params) => ({ roomId: params.roomId }),
  },
  validateSearch: (search) => roomSearchSchema.parse(search),
  beforeLoad: () => requireAuthGuard(),
  pendingComponent: RoutePending,
  errorComponent: RouteError,
  component: RoomPage,
});
