import { Outlet, createRootRouteWithContext } from '@tanstack/react-router'
import type { QueryClient } from '@tanstack/react-query'

interface IRouterContext {
  queryClient: QueryClient
}

export const Route = createRootRouteWithContext<IRouterContext>()({
  component: () => <Outlet />,
})
