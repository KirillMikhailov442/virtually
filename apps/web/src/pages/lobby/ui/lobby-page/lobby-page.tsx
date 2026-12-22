import { lobbyQueryOptions } from '../../api/call-lobby.queries';
import { useMediaDevices } from '../../hooks/use-media-devices';
import { CallDetails } from '../call-details';
import { VideoPreview } from '../video-preview';
import s from './lobby-page.module.scss';
import { Box, Heading } from '@chakra-ui/react';
import { useSuspenseQuery } from '@tanstack/react-query';
import { useParams } from '@tanstack/react-router';
import { RoutePath } from '@shared/config';
import { useLocale } from '@shared/i18n';
import { USER } from '@entities/user';

const LOGO_SRC = `${import.meta.env.BASE_URL}icons/virtually-192.png`;

export const LobbyPage = () => {
  const { callId } = useParams({ from: RoutePath.Lobby });
  const { locale } = useLocale();
  const { data: lobby } = useSuspenseQuery(lobbyQueryOptions(callId, locale));
  const media = useMediaDevices();

  return (
    <Box bg="app.bg" className={s.root} color="app.fg" fontFamily="body" fontSize="15px">
      <Box as="main" className={s.main}>
        <Box alignItems="center" as="header" display="flex" gap="12px">
          <img alt="Virtually" className={s.logo} height={40} src={LOGO_SRC} width={40} />
          <Heading as="h1" fontSize="24px" fontWeight="700" margin={0}>
            Virtually
          </Heading>
        </Box>
        <Box className={s.cardsRow}>
          <VideoPreview media={media} name={USER[locale].name} />
          <CallDetails lobby={lobby} media={media} />
        </Box>
      </Box>
    </Box>
  );
};
