import { requireAuthGuard } from './guards';
import { rootRoute } from './root-route';
import { createRoute } from '@tanstack/react-router';

import { RoutePath } from '@shared/config';
import { RouteError, RoutePending } from '@shared/ui';

import { roomParticipantsQueryOptions, roomQueryOptions } from '@entities/room';

import { lobbyCallIdSchema, LobbyPage } from '@pages/lobby';

export const lobbyRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: RoutePath.Lobby,
  params: {
    parse: (raw) => lobbyCallIdSchema.parse(raw),
    stringify: (params) => ({ callId: params.callId }),
  },
  beforeLoad: async ({ context, params }) => {
    await requireAuthGuard();
    await Promise.all([
      context.queryClient.ensureQueryData(roomQueryOptions(params.callId)),
      context.queryClient.ensureQueryData(roomParticipantsQueryOptions(params.callId)),
    ]);
  },
  pendingComponent: RoutePending,
  errorComponent: RouteError,
  component: LobbyPage,
});
