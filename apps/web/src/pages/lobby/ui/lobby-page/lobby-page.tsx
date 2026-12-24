import { lobbyQueryOptions } from '../../api/call-lobby.queries';
import { useMediaDevices } from '../../hooks/use-media-devices';
import { CallDetails } from '../call-details';
import { VideoPreview } from '../video-preview';
import s from './lobby-page.module.scss';
import { Box } from '@chakra-ui/react';
import { useSuspenseQuery } from '@tanstack/react-query';
import { useParams } from '@tanstack/react-router';

import { RoutePath } from '@shared/config';
import { useLocale } from '@shared/i18n';
import { AppLogo } from '@shared/ui';

import { USER } from '@entities/user';

export const LobbyPage = () => {
  const { callId } = useParams({ from: RoutePath.Lobby });
  const { locale } = useLocale();
  const { data: lobby } = useSuspenseQuery(lobbyQueryOptions(callId, locale));
  const media = useMediaDevices();

  return (
    <Box bg="app.bg" className={s.root} color="app.fg" fontFamily="body" fontSize="15px">
      <Box as="main" className={s.main}>
        <Box as="header">
          <AppLogo titleAs="h1" />
        </Box>
        <Box className={s.cardsRow}>
          <VideoPreview media={media} name={USER[locale].name} />
          <CallDetails lobby={lobby} media={media} />
        </Box>
      </Box>
    </Box>
  );
};
