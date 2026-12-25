import { RoomStatus } from '../model/room-status.const';
import type { IRoomListItem } from '../types';

const parseTimestamp = (value: string | null): number | null => {
  if (value === null) {
    return null;
  }

  const timestamp = Date.parse(value);

  return Number.isNaN(timestamp) ? null : timestamp;
};

const getDiff = (start: number | null, end: number | null): number | null => {
  if (start === null || end === null) {
    return null;
  }

  return Math.max(end - start, 0);
};

export const getRoomDurationMs = (room: IRoomListItem, nowMs: number): number | null => {
  const scheduledDuration = getDiff(parseTimestamp(room.scheduledStartAt), parseTimestamp(room.scheduledEndAt));

  if (room.status === RoomStatus.Closed) {
    return getDiff(parseTimestamp(room.startedAt), parseTimestamp(room.endedAt)) ?? scheduledDuration;
  }

  if (room.status === RoomStatus.Started) {
    return getDiff(parseTimestamp(room.startedAt), nowMs) ?? scheduledDuration;
  }

  return scheduledDuration;
};
