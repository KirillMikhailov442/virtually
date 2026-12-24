import { queryClient } from '../providers/query-provider';
import { dashboardRoute } from './dashboard-route';
import { lobbyRoute } from './lobby-route';
import { roomsRoute } from './rooms-route';
import { rootRoute } from './root-route';
import { createRouter } from '@tanstack/react-router';

const routeTree = rootRoute.addChildren([dashboardRoute, lobbyRoute, roomsRoute]);

export const router = createRouter({
  routeTree,
  basepath: import.meta.env.BASE_URL.replace(/\/$/, ''),
  context: { queryClient },
  defaultPreload: 'intent',
});

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}
