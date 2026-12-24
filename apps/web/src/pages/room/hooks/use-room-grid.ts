import { getGridColumns } from '../lib/get-grid-columns';
import { splitIntoChunks } from '../lib/split-into-chunks';
import { MAX_COLUMNS, MIN_CAROUSEL_COLUMNS, SLIDE_CAPACITY } from '../model/room-grid.const';
import type { IRoomParticipant, RoomGridModel } from '../types';
import { useBreakpointValue } from '@chakra-ui/react';

const VIEWPORT_COLUMNS = { base: 1, md: 2, lg: MAX_COLUMNS } as const;

export const useRoomGrid = (participants: readonly IRoomParticipant[]): RoomGridModel => {
  const maxColumns = useBreakpointValue(VIEWPORT_COLUMNS) ?? 1;
  const count = participants.length;

  if (count > SLIDE_CAPACITY) {
    const columns = Math.max(MIN_CAROUSEL_COLUMNS, Math.min(maxColumns, MAX_COLUMNS));

    return {
      mode: 'carousel',
      columns,
      slides: splitIntoChunks(participants, SLIDE_CAPACITY),
    };
  }

  const columns = Math.min(getGridColumns(count), maxColumns);

  return {
    mode: 'grid',
    columns,
    rows: splitIntoChunks(participants, columns),
  };
};
