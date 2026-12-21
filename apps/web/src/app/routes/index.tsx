import { createFileRoute } from '@tanstack/react-router'

import { DashboardPage, callsQueryOptions } from '@pages/dashboard'
import { RouteError, RoutePending } from '@shared/ui'
import { RoutePath } from '@shared/config'
import { queryClient } from '@app/providers/query-provider'
import { getLocale } from '@shared/i18n'

export const Route = createFileRoute(RoutePath.Dashboard)({
  beforeLoad: async ({ context }) => {
    await context.queryClient.ensureQueryData(callsQueryOptions(getLocale()))
  },
  pendingComponent: RoutePending,
  errorComponent: RouteError,
  component: DashboardPage,
})
