import { useNow } from '../../hooks/use-now';
import { useRoomsTableScroll } from '../../hooks/use-rooms-table-scroll';
import { ROOM_DURATION_TICK_MS } from '../../model/rooms.const';
import { RoomParticipants } from '../room-participants';
import { RoomStatusBadge } from '../room-status-badge';
import { RowActionsMenu } from '../row-actions-menu';
import s from './calls-table.module.scss';
import { Box } from '@chakra-ui/react';
import clsx from 'clsx';

import { useLocale, useTranslations } from '@shared/i18n';

import { formatRoomDuration, formatRoomStart, getRoomDurationMs } from '@entities/room';
import type { IRoomListItem } from '@entities/room';

interface CallsTableProps {
  rooms: readonly IRoomListItem[];
  hasNextPage: boolean;
  isFetchingNextPage: boolean;
  onLoadMore: () => void;
  resetKey: string;
}

export const CallsTable = ({ rooms, hasNextPage, isFetchingNextPage, onLoadMore, resetKey }: CallsTableProps) => {
  const t = useTranslations();
  const { locale } = useLocale();
  const nowMs = useNow(ROOM_DURATION_TICK_MS);
  const { scrollRef, sentinelRef } = useRoomsTableScroll(hasNextPage && !isFetchingNextPage, onLoadMore, resetKey);

  return (
    <Box aria-label={t('calls.history')} as="section" className={s.table} role="table">
      <div ref={scrollRef} className={s.scroll}>
        <div className={clsx(s.row, s.headRow)} role="row">
          <span role="columnheader">{t('calls.table.topic')}</span>
          <span role="columnheader">{t('calls.table.start')}</span>
          <span role="columnheader">{t('calls.table.duration')}</span>
          <span role="columnheader">{t('calls.table.status')}</span>
          <span role="columnheader">{t('calls.table.participants')}</span>
          <span className={s.actionsHeader} role="columnheader">
            {t('rowActions.label')}
          </span>
        </div>
        {rooms.map((room) => (
          <div key={room.id} className={clsx(s.row, s.bodyRow)} role="row">
            <span className={s.topic} role="cell" title={room.topic}>
              {room.topic}
            </span>
            <span className={s.start} role="cell">
              {formatRoomStart(room.scheduledStartAt, locale)}
            </span>
            <span className={s.duration} role="cell">
              {formatRoomDuration(getRoomDurationMs(room, nowMs), locale)}
            </span>
            <span role="cell">
              <RoomStatusBadge status={room.status} />
            </span>
            <span role="cell">
              <RoomParticipants room={room} />
            </span>
            <span className={s.actions} role="cell">
              <RowActionsMenu room={room} />
            </span>
          </div>
        ))}
        <div ref={sentinelRef} aria-hidden="true" className={s.sentinel} />
        {isFetchingNextPage && (
          <div className={s.loading} role="status">
            {t('calls.loadingMore')}
          </div>
        )}
      </div>
    </Box>
  );
};
