import { getInitials } from '../../lib/get-initials';
import type { IMediaDevices } from '../../types';
import { PreviewStage } from '../preview-stage';
import s from './video-preview.module.scss';
import { Box, Button, Heading, Text } from '@chakra-ui/react';
import clsx from 'clsx';
import { Mic, MicOff, Video, VideoOff } from 'lucide-react';

import { useTranslations } from '@shared/i18n';
import { Tooltip } from '@shared/ui';

interface VideoPreviewProps {
  name: string;
  media: IMediaDevices;
}

export const VideoPreview = ({ name, media }: VideoPreviewProps) => {
  const t = useTranslations();

  const micLabel = media.micEnabled ? t('lobby.micOnLabel') : t('lobby.micOffLabel');
  const cameraLabel = media.cameraEnabled ? t('lobby.cameraOnLabel') : t('lobby.cameraOffLabel');

  return (
    <Box as="section" className={s.preview}>
      <PreviewStage media={media} name={name} />
      {media.status !== 'ready' && (
        <Box className={s.request}>
          <Box as="span" bg="app.avatarBg" className={s.avatar} color="app.avatarFg">
            {getInitials(name)}
          </Box>
          <Heading as="h2" fontSize="20px" fontWeight="700" margin={0}>
            {t('lobby.accessTitle')}
          </Heading>
          <Text className={s.requestDescription} color="app.muted" margin={0}>
            {t('lobby.accessDescription')}
          </Text>
          <Button
            _hover={{ bg: 'app.accentHover' }}
            bg="app.accent"
            borderRadius="var(--v-radius-control)"
            color="app.onAccent"
            fontSize="15px"
            fontWeight="600"
            height="var(--v-control)"
            onClick={media.request}
            paddingInline="24px"
          >
            {t('lobby.allowAccess')}
          </Button>
        </Box>
      )}
      <Box as="span" className={s.badge}>
        {name}
      </Box>
      <Box className={s.toggles}>
        <Tooltip content={micLabel}>
          <button
            aria-label={micLabel}
            aria-pressed={!media.micEnabled}
            className={clsx(s.toggle, !media.micEnabled && s.toggleOff)}
            onClick={media.toggleMic}
            type="button"
          >
            {media.micEnabled ? (
              <Mic aria-hidden="true" size={22} strokeWidth={1.8} />
            ) : (
              <MicOff aria-hidden="true" size={22} strokeWidth={1.8} />
            )}
          </button>
        </Tooltip>
        <Tooltip content={cameraLabel}>
          <button
            aria-label={cameraLabel}
            aria-pressed={!media.cameraEnabled}
            className={clsx(s.toggle, !media.cameraEnabled && s.toggleOff)}
            onClick={media.toggleCamera}
            type="button"
          >
            {media.cameraEnabled ? (
              <Video aria-hidden="true" size={22} strokeWidth={1.8} />
            ) : (
              <VideoOff aria-hidden="true" size={22} strokeWidth={1.8} />
            )}
          </button>
        </Tooltip>
      </Box>
    </Box>
  );
};
