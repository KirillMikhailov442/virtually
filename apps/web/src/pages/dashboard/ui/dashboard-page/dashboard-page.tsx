import { useSuspenseQuery } from '@tanstack/react-query'
import { Box, Heading } from '@chakra-ui/react'
import { useLocale, useTranslations } from '@shared/i18n'

import { callsQueryOptions } from '../../api/calls.queries'
import { CallsContent } from '../calls-content'
import { JoinCallCard } from '../join-call-card'
import { NewCallCard } from '../new-call-card'
import { ProfileMenu } from '../profile-menu'
import s from './dashboard-page.module.scss'

const LOGO_SRC = `${import.meta.env.BASE_URL}icons/virtually-192.png`

export const DashboardPage = () => {
  const t = useTranslations()
  const { locale } = useLocale()
  const { data: calls } = useSuspenseQuery(callsQueryOptions(locale))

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
        <CallsContent calls={calls} />
      </Box>
    </Box>
  )
}
