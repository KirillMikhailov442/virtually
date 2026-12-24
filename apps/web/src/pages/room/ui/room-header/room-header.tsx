import { getInitials } from '../../lib/get-initials';
import type { IRoomParticipant } from '../../types';
import { RecordingBadge } from '../recording-badge';
import s from './room-header.module.scss';
import { Box, Heading } from '@chakra-ui/react';

import { ProfileMenu } from '@widgets/profile-menu';

interface RoomHeaderProps {
  title: string;
  participants: readonly IRoomParticipant[];
}

export const RoomHeader = ({ title, participants }: RoomHeaderProps) => {
  return (
    <Box as="header" className={s.header}>
      <Box alignItems="center" as="div" className={s.titleRow} display="flex" gap="12px" minWidth="0">
        <Heading as="h1" fontSize="18px" fontWeight="700" margin={0} truncate>
          {title}
        </Heading>
        <Box as="div" className={s.chips} display="flex">
          {participants.map((participant) => (
            <Box key={participant.name} as="span" bg={participant.color} className={s.chip} color="app.badgeFg">
              {getInitials(participant.name)}
            </Box>
          ))}
        </Box>
      </Box>
      <Box alignItems="center" as="div" display="flex" gap="16px">
        <RecordingBadge />
        <ProfileMenu />
      </Box>
    </Box>
  );
};
