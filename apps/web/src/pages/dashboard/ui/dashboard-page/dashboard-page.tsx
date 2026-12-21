import { useQuery } from '@tanstack/react-query'
import { Box, Heading } from '@chakra-ui/react'
import { Video } from 'lucide-react'
import { useLocale, useTranslations } from '@shared/i18n'
import { PageError, PageSkeleton } from '@shared/ui'

import { callsQueryOptions } from '../../api/calls.queries'
import { CallsTable } from '../calls-table'
import { EmptyCalls } from '../empty-calls'
import { JoinCallCard } from '../join-call-card'
import { NewCallCard } from '../new-call-card'
import { ProfileMenu } from '../profile-menu'
import s from './dashboard-page.module.scss'

const LOGO_SRC = `${import.meta.env.BASE_URL}icons/virtually-192.png`

export const DashboardPage = () => {
  const t = useTranslations()
  const { locale } = useLocale()
  const { data: calls, isPending, isError, error, refetch } = useQuery(callsQueryOptions(locale))

  if (isPending) {
    return <PageSkeleton />
  }

  if (isError) {
    return <PageError title={t.errorTitle} description={error.message} onRetry={() => void refetch()} />
  }

  return (
    <Box className={s.root} bg="app.bg" color="app.fg" fontFamily="body" fontSize="15px">
      <Box as="main" className={s.main}>
        <Box as="header" display="flex" justifyContent="space-between" alignItems="center" flexWrap="wrap" gap="12px">
          <Box display="flex" alignItems="center" gap="12px" minWidth="0">
            <img src={LOGO_SRC} width={40} height={40} alt="Virtually" className={s.logo} />
            <Heading as="h1" margin={0} fontSize="24px" fontWeight="700">
              Virtually
            </Heading>
          </Box>
          <ProfileMenu />
        </Box>
        <Box className={s.cardsRow}>
          <NewCallCard />
          <JoinCallCard />
        </Box>
        {calls.length === 0 ? (
          <EmptyCalls
            illustration={<Video size={48} strokeWidth={1.75} />}
            title={t.callsEmptyTitle}
            description={t.callsEmptyDescription}
            action={
              <Box
                as="button"
                height="var(--v-control)"
                paddingInline="20px"
                borderRadius="var(--v-radius-control)"
                fontWeight="600"
                fontSize="15px"
                whiteSpace="nowrap"
                bg="app.accent"
                color="app.onAccent"
                _hover={{ bg: 'app.accentHover' }}
              >
                {t.createCall}
              </Box>
            }
          />
        ) : (
          <CallsTable calls={calls} />
        )}
      </Box>
    </Box>
  )
}
