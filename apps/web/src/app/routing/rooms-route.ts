import { rootRoute } from './root-route';
import { createRoute } from '@tanstack/react-router';
import { RoutePath } from '@shared/config';
import { RouteError, RoutePending } from '@shared/ui';
import { ROOM_PARAMS_SCHEMA, ROOM_SEARCH_SCHEMA, RoomPage } from '@pages/room';

export const roomsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: RoutePath.Rooms,
  params: {
    parse: (raw) => ROOM_PARAMS_SCHEMA.parse(raw),
    stringify: (params) => ({ roomId: params.roomId }),
  },
  validateSearch: (search) => ROOM_SEARCH_SCHEMA.parse(search),
  pendingComponent: RoutePending,
  errorComponent: RouteError,
  component: RoomPage,
});
