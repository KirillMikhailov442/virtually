import type { RoomStatus } from '../model/room-status.const';

export interface IRoomParticipantSummary {
  id: string | null;
  name: string;
  surname: string;
  avatarUrl: string;
}

export interface IRoomListItem {
  id: string;
  organizerId: string;
  slug: string;
  topic: string;
  maxParticipants: number;
  status: string;
  livekitRoom: string;
  scheduledStartAt: string;
  scheduledEndAt: string;
  hasPassword: boolean;
  createdAt: string;
  updatedAt: string;
  startedAt: string | null;
  endedAt: string | null;
  participants: readonly IRoomParticipantSummary[];
}

export interface IPaginationMeta {
  page: number;
  pageSize: number;
  total: number;
}

export interface IRoomsPage {
  items: readonly IRoomListItem[];
  meta: IPaginationMeta;
}

export interface IRoomsQuery {
  search?: string;
  status?: RoomStatus;
}
