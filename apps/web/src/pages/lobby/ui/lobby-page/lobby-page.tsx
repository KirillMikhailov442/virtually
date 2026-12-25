import { useMediaDevices } from '../../hooks/use-media-devices';
import { CallDetails } from '../call-details';
import { VideoPreview } from '../video-preview';
import s from './lobby-page.module.scss';
import { Box } from '@chakra-ui/react';
import { useSuspenseQuery } from '@tanstack/react-query';
import { useParams } from '@tanstack/react-router';

import { RoutePath } from '@shared/config';
import { AppLogo } from '@shared/ui';

import { roomParticipantsQueryOptions, roomQueryOptions } from '@entities/room';
import { useSession } from '@entities/session';
import { getUserFullName } from '@entities/user';

export const LobbyPage = () => {
  const { callId } = useParams({ from: RoutePath.Lobby });
  const { session } = useSession();
  const { data: room } = useSuspenseQuery(roomQueryOptions(callId));
  const { data: participants } = useSuspenseQuery(roomParticipantsQueryOptions(callId));
  const media = useMediaDevices();

  return (
    <Box bg="app.bg" className={s.root} color="app.fg" fontFamily="body" fontSize="15px">
      <Box as="main" className={s.main}>
        <Box as="header">
          <AppLogo titleAs="h1" />
        </Box>
        <Box className={s.cardsRow}>
          <VideoPreview media={media} name={getUserFullName(session.user)} />
          <CallDetails media={media} participants={participants.items} room={room} />
        </Box>
      </Box>
    </Box>
  );
};
