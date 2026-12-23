import { ModalsHost } from '../providers';
import type { QueryClient } from '@tanstack/react-query';
import { createRootRouteWithContext, Outlet } from '@tanstack/react-router';

interface IRouterContext {
  queryClient: QueryClient;
}

export const rootRoute = createRootRouteWithContext<IRouterContext>()({
  component: () => (
    <>
      <Outlet />
      <ModalsHost />
    </>
  ),
});
