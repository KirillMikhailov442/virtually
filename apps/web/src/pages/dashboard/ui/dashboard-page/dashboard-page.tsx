import { callsQueryOptions } from '../../api/calls.queries';
import { CallsContent } from '../calls-content';
import { JoinCallCard } from '../join-call-card';
import { NewCallCard } from '../new-call-card';
import s from './dashboard-page.module.scss';
import { Box } from '@chakra-ui/react';
import { useSuspenseQuery } from '@tanstack/react-query';

import { useLocale } from '@shared/i18n';
import { AppLogo } from '@shared/ui';

import { ProfileMenu } from '@widgets/profile-menu';

export const DashboardPage = () => {
  const { locale } = useLocale();
  const { data: calls } = useSuspenseQuery(callsQueryOptions(locale));

  return (
    <Box bg="app.bg" className={s.root} color="app.fg" fontFamily="body" fontSize="15px">
      <Box as="main" className={s.main}>
        <Box alignItems="center" as="header" display="flex" flexWrap="wrap" gap="12px" justifyContent="space-between">
          <AppLogo titleAs="h1" />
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
