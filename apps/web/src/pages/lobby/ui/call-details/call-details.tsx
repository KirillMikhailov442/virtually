import { useLobbyDateLabel } from '../../hooks/use-lobby-date-label';
import { getInitials } from '../../lib/get-initials';
import { AVATAR_COLORS, JOINING_TIMEOUT_MS } from '../../model/lobby.const';
import type { IMediaDevices } from '../../types';
import s from './call-details.module.scss';
import { Box, Button, Heading, Text } from '@chakra-ui/react';
import clsx from 'clsx';
import { Eye, EyeOff, Mic, Video } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

import { useTranslations } from '@shared/i18n';
import { Input, Tooltip } from '@shared/ui';

import { ParticipantStatus } from '@entities/room';
import type { IRoom, IRoomParticipant } from '@entities/room';

interface CallDetailsProps {
  room: IRoom;
  participants: readonly IRoomParticipant[];
  media: IMediaDevices;
}

export const CallDetails = ({ room, participants, media }: CallDetailsProps) => {
  const t = useTranslations();
  const dateLabel = useLobbyDateLabel(room);
  const inCallCount = participants.filter((participant) => participant.status === ParticipantStatus.Joined).length;

  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [joining, setJoining] = useState(false);
  const joiningTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (joiningTimerRef.current !== null) {
        window.clearTimeout(joiningTimerRef.current);
      }
    };
  }, []);

  const canJoin = !room.hasPassword || password.length > 0;

  const deviceStatusLabel = (enabled: boolean): string => {
    if (media.status !== 'ready') {
      return t('lobby.deviceNoAccess');
    }

    return enabled ? t('lobby.deviceOn') : t('lobby.deviceOff');
  };

  const join = (): void => {
    setJoining(true);
    joiningTimerRef.current = window.setTimeout(() => setJoining(false), JOINING_TIMEOUT_MS);
  };

  return (
    <Box as="section" className={s.details}>
      <Box className={s.heading}>
        <Text as="span" className={s.date} margin={0}>
          {dateLabel}
        </Text>
        <Heading as="h2" fontSize="24px" fontWeight="700" margin={0}>
          {room.topic}
        </Heading>
        <Box className={s.participantsRow}>
          <Box className={s.avatars}>
            {participants.map((participant, index) => (
              <span
                key={participant.id}
                className={s.participantAvatar}
                style={{ backgroundColor: AVATAR_COLORS[index % AVATAR_COLORS.length] }}
              >
                {getInitials(participant.displayName)}
              </span>
            ))}
          </Box>
          <Text color="app.muted" fontSize="14px" margin={0}>
            {t('lobby.inCall', { count: inCallCount })}
          </Text>
        </Box>
      </Box>
      <Box className={s.devices}>
        <Box className={s.deviceRow}>
          <span aria-hidden="true" className={s.deviceIcon}>
            <Mic size={20} strokeWidth={1.8} />
          </span>
          <span className={s.deviceName}>{t('lobby.mic')}</span>
          <span className={clsx(s.deviceStatus, media.status !== 'ready' && s.deviceStatusDanger)}>
            {deviceStatusLabel(media.micEnabled)}
          </span>
        </Box>
        <Box className={s.deviceRow}>
          <span aria-hidden="true" className={s.deviceIcon}>
            <Video size={20} strokeWidth={1.8} />
          </span>
          <span className={s.deviceName}>{t('lobby.camera')}</span>
          <span className={clsx(s.deviceStatus, media.status !== 'ready' && s.deviceStatusDanger)}>
            {deviceStatusLabel(media.cameraEnabled)}
          </span>
        </Box>
      </Box>
      {room.hasPassword && (
        <Box className={s.passwordBlock}>
          <label className={s.passwordLabel} htmlFor="lobby-password">
            {t('lobby.passwordLabel')}
          </label>
          <Input
            id="lobby-password"
            onChange={setPassword}
            placeholder={t('lobby.passwordPlaceholder')}
            trailing={
              <Tooltip content={showPassword ? t('lobby.hidePassword') : t('lobby.showPassword')}>
                <button
                  aria-label={showPassword ? t('lobby.hidePassword') : t('lobby.showPassword')}
                  className={s.passwordToggle}
                  onClick={() => setShowPassword(!showPassword)}
                  type="button"
                >
                  {showPassword ? (
                    <EyeOff aria-hidden="true" size={20} strokeWidth={1.8} />
                  ) : (
                    <Eye aria-hidden="true" size={20} strokeWidth={1.8} />
                  )}
                </button>
              </Tooltip>
            }
            type={showPassword ? 'text' : 'password'}
            value={password}
          />
          <Text className={s.passwordHint} margin={0}>
            {t('lobby.passwordHint')}
          </Text>
        </Box>
      )}
      <Button
        _disabled={{ cursor: 'default' }}
        _hover={{ bg: canJoin ? 'app.accentHover' : 'app.btn' }}
        bg={canJoin ? 'app.accent' : 'app.btn'}
        borderRadius="var(--v-radius-control)"
        color={canJoin ? 'app.onAccent' : 'app.muted'}
        disabled={!canJoin}
        fontSize="15px"
        fontWeight="600"
        height="48px"
        onClick={join}
      >
        {joining ? t('lobby.joining') : t('lobby.join')}
      </Button>
    </Box>
  );
};
