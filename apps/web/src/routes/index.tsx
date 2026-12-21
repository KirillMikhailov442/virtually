import { createFileRoute } from '@tanstack/react-router'

import { DashboardPage, callsQueryOptions } from '@pages/dashboard'
import { RouteError, RoutePending } from '@app/routing'
import { queryClient } from '@app/providers/query-provider'
import { getLocale } from '@shared/i18n'

// The literal path is required by the router plugin — it rewrites it to the
// generated route id. Navigation always goes through the AppRoute registry.
export const Route = createFileRoute('/')({
  beforeLoad: () => {
    void queryClient.ensureQueryData(callsQueryOptions(getLocale()))
  },
  pendingComponent: RoutePending,
  errorComponent: RouteError,
  component: DashboardPage,
})
