import { getInitials } from '../../lib/get-initials';
import type { IMediaDevices } from '../../types';
import s from './preview-stage.module.scss';
import { Box } from '@chakra-ui/react';
import { useEffect, useRef } from 'react';

interface PreviewStageProps {
  name: string;
  media: IMediaDevices;
}

export const PreviewStage = ({ name, media }: PreviewStageProps) => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (!videoRef.current || !media.stream) {
      return;
    }

    videoRef.current.srcObject = media.stream;
  }, [media.stream]);

  if (media.status !== 'ready') {
    return null;
  }

  if (media.cameraEnabled) {
    return <video ref={videoRef} autoPlay className={s.video} muted playsInline />;
  }

  return (
    <Box as="span" bg="app.avatarBg" className={s.avatar} color="app.avatarFg">
      {getInitials(name)}
    </Box>
  );
};
