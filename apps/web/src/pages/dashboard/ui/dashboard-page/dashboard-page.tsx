import { callsQueryOptions } from '../../api/calls.queries';
import { CallsContent } from '../calls-content';
import { JoinCallCard } from '../join-call-card';
import { NewCallCard } from '../new-call-card';
import s from './dashboard-page.module.scss';
import { Box, Heading } from '@chakra-ui/react';
import { useSuspenseQuery } from '@tanstack/react-query';
import { useLocale } from '@shared/i18n';
import { ProfileMenu } from '@widgets/profile-menu';

const LOGO_SRC = `${import.meta.env.BASE_URL}icons/virtually-192.png`;

export const DashboardPage = () => {
  const { locale } = useLocale();
  const { data: calls } = useSuspenseQuery(callsQueryOptions(locale));

  return (
    <Box bg="app.bg" className={s.root} color="app.fg" fontFamily="body" fontSize="15px">
      <Box as="main" className={s.main}>
        <Box alignItems="center" as="header" display="flex" flexWrap="wrap" gap="12px" justifyContent="space-between">
          <Box alignItems="center" display="flex" gap="12px" minWidth="0">
            <img alt="Virtually" className={s.logo} height={40} src={LOGO_SRC} width={40} />
            <Heading as="h1" fontSize="24px" fontWeight="700" margin={0}>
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
  );
};
