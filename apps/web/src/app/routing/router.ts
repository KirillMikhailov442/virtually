import { createRouter } from '@tanstack/react-router'

import { routeTree } from '../../routeTree.gen'
import { queryClient } from '../providers/query-provider'

export const router = createRouter({
  routeTree,
  basepath: import.meta.env.BASE_URL.replace(/\/$/, ''),
  context: { queryClient },
  defaultPreload: 'intent',
})

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}
