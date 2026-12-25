import { DEFAULT_PARTICIPANT_COUNT, getRoomParticipants } from '../../model/room.const';
import { CallControls } from '../call-controls';
import { ParticipantsGrid } from '../participants-grid';
import { RoomHeader } from '../room-header';
import s from './room-page.module.scss';
import { Box } from '@chakra-ui/react';
import { useNavigate, useSearch } from '@tanstack/react-router';

import { RoutePath } from '@shared/config';
import { useLocale, useTranslations } from '@shared/i18n';

import { useSession } from '@entities/session';
import { getUserFullName } from '@entities/user';

export const RoomPage = () => {
  const { locale } = useLocale();
  const t = useTranslations();
  const { session } = useSession();
  const navigate = useNavigate();
  const search = useSearch({ from: RoutePath.Rooms });
  const count = search.count ?? DEFAULT_PARTICIPANT_COUNT;
  const participants = getRoomParticipants(locale, count, getUserFullName(session.user));

  const leave = (): void => {
    void navigate({ to: RoutePath.Dashboard });
  };

  return (
    <Box bg="app.bg" className={s.root} color="app.fg" fontFamily="body" fontSize="15px">
      <Box as="main" className={s.main}>
        <RoomHeader participants={participants} title={t('room.title')} />
        <Box className={s.content}>
          <ParticipantsGrid participants={participants} />
        </Box>
      </Box>
      <CallControls onLeave={leave} />
    </Box>
  );
};
