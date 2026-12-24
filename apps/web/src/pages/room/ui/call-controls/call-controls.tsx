import s from './call-controls.module.scss';
import { Box } from '@chakra-ui/react';
import clsx from 'clsx';
import {
  Menu,
  MessageSquare,
  Mic,
  MicOff,
  MonitorUp,
  MoreHorizontal,
  Phone,
  Smile,
  Video,
  VideoOff,
} from 'lucide-react';
import { useState } from 'react';

import { useTranslations } from '@shared/i18n';
import { Tooltip } from '@shared/ui';

interface CallControlsProps {
  onLeave: () => void;
}

export const CallControls = ({ onLeave }: CallControlsProps) => {
  const t = useTranslations();
  const [micEnabled, setMicEnabled] = useState(true);
  const [cameraEnabled, setCameraEnabled] = useState(true);

  const micLabel = micEnabled ? t('room.micOnLabel') : t('room.micOffLabel');
  const cameraLabel = cameraEnabled ? t('room.cameraOnLabel') : t('room.cameraOffLabel');

  return (
    <Box as="footer" className={s.bar}>
      <Box as="div" className={s.side}>
        <Tooltip content={t('room.menu')}>
          <button aria-label={t('room.menu')} className={s.control} type="button">
            <Menu aria-hidden="true" size={22} strokeWidth={1.8} />
          </button>
        </Tooltip>
      </Box>
      <Box as="div" className={s.group}>
        <Tooltip content={micLabel}>
          <button
            aria-label={micLabel}
            aria-pressed={!micEnabled}
            className={clsx(s.control, !micEnabled && s.controlOff)}
            onClick={() => setMicEnabled(!micEnabled)}
            type="button"
          >
            {micEnabled ? (
              <Mic aria-hidden="true" size={22} strokeWidth={1.8} />
            ) : (
              <MicOff aria-hidden="true" size={22} strokeWidth={1.8} />
            )}
          </button>
        </Tooltip>
        <Tooltip content={cameraLabel}>
          <button
            aria-label={cameraLabel}
            aria-pressed={!cameraEnabled}
            className={clsx(s.control, !cameraEnabled && s.controlOff)}
            onClick={() => setCameraEnabled(!cameraEnabled)}
            type="button"
          >
            {cameraEnabled ? (
              <Video aria-hidden="true" size={22} strokeWidth={1.8} />
            ) : (
              <VideoOff aria-hidden="true" size={22} strokeWidth={1.8} />
            )}
          </button>
        </Tooltip>
        <Tooltip content={t('room.share')}>
          <button aria-label={t('room.share')} className={s.control} type="button">
            <MonitorUp aria-hidden="true" size={22} strokeWidth={1.8} />
          </button>
        </Tooltip>
        <Tooltip content={t('room.more')}>
          <button aria-label={t('room.more')} className={s.control} type="button">
            <MoreHorizontal aria-hidden="true" size={22} strokeWidth={1.8} />
          </button>
        </Tooltip>
        <Tooltip content={t('room.leave')}>
          <button aria-label={t('room.leave')} className={clsx(s.control, s.leave)} onClick={onLeave} type="button">
            <Phone aria-hidden="true" size={22} strokeWidth={1.8} />
          </button>
        </Tooltip>
      </Box>
      <Box as="div" className={s.side}>
        <Tooltip content={t('room.chat')}>
          <button aria-label={t('room.chat')} className={s.control} type="button">
            <MessageSquare aria-hidden="true" size={22} strokeWidth={1.8} />
          </button>
        </Tooltip>
        <Tooltip content={t('room.reactions')}>
          <button aria-label={t('room.reactions')} className={s.control} type="button">
            <Smile aria-hidden="true" size={22} strokeWidth={1.8} />
          </button>
        </Tooltip>
      </Box>
    </Box>
  );
};
