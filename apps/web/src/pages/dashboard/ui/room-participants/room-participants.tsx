import { ROOM_AVATAR_PALETTES, ROOM_MAX_AVATARS } from '../../model/rooms.const';
import s from './room-participants.module.scss';
import { Avatar, AvatarGroup } from '@chakra-ui/react';

import type { IRoomListItem } from '@entities/room';

interface RoomParticipantsProps {
  room: IRoomListItem;
}

export const RoomParticipants = ({ room }: RoomParticipantsProps) => {
  const visibleParticipants = room.participants.slice(0, ROOM_MAX_AVATARS);
  const restCount = room.participants.length - visibleParticipants.length;

  return (
    <span className={s.wrapper}>
      <AvatarGroup aria-hidden="true" gap="-8px">
        {visibleParticipants.map((participant, index) => (
          <Avatar.Root
            key={participant.id ?? `${participant.name}-${participant.surname}-${index}`}
            colorPalette={ROOM_AVATAR_PALETTES[index % ROOM_AVATAR_PALETTES.length]}
            size="sm"
          >
            {participant.avatarUrl !== '' && <Avatar.Image alt="" src={participant.avatarUrl} />}
            <Avatar.Fallback name={`${participant.name} ${participant.surname}`} />
          </Avatar.Root>
        ))}
        {restCount > 0 && (
          <Avatar.Root colorPalette="gray" size="sm">
            <Avatar.Fallback>+{restCount}</Avatar.Fallback>
          </Avatar.Root>
        )}
      </AvatarGroup>
      <span className={s.count}>
        {room.participants.length}/{room.maxParticipants}
      </span>
    </span>
  );
};
