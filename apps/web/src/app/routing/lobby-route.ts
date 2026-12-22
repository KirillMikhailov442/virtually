import { rootRoute } from './root-route';
import { createRoute } from '@tanstack/react-router';
import { RoutePath } from '@shared/config';
import { getLocale } from '@shared/i18n';
import { RouteError, RoutePending } from '@shared/ui';
import { LOBBY_CALL_ID_SCHEMA, LobbyPage, lobbyQueryOptions } from '@pages/lobby';

export const lobbyRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: RoutePath.Lobby,
  params: {
    parse: (raw) => LOBBY_CALL_ID_SCHEMA.parse(raw),
    stringify: (params) => ({ callId: params.callId }),
  },
  beforeLoad: async ({ context, params }) => {
    await context.queryClient.ensureQueryData(lobbyQueryOptions(params.callId, getLocale()));
  },
  pendingComponent: RoutePending,
  errorComponent: RouteError,
  component: LobbyPage,
});
