import { getInitials } from '../../lib/get-initials';
import type { IRoomParticipant } from '../../types';
import s from './participant-tile.module.scss';
import { Box } from '@chakra-ui/react';

interface ParticipantTileProps {
  participant: IRoomParticipant;
}

export const ParticipantTile = ({ participant }: ParticipantTileProps) => {
  return (
    <Box as="section" bg="app.card" className={s.tile}>
      <Box as="span" bg={participant.color} className={s.avatar} color="app.badgeFg">
        {getInitials(participant.name)}
      </Box>
      <Box as="span" bg={participant.color} className={s.badge} color="app.badgeFg">
        {participant.name}
      </Box>
    </Box>
  );
};
