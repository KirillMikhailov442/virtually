import type { ParticipantStatus, RoomStatus } from '../model';

export interface IRoomParticipantSummary {
  id: string | null;
  name: string;
  surname: string;
  avatarUrl: string;
}

export interface IRoom {
  id: string;
  organizerId: string;
  topic: string;
  maxParticipants: number;
  status: RoomStatus;
  livekitRoom: string;
  scheduledStartAt: string;
  scheduledEndAt: string;
  hasPassword: boolean;
  createdAt: string;
  updatedAt: string;
  startedAt: string | null;
  endedAt: string | null;
}

export interface IRoomListItem extends IRoom {
  participants: readonly IRoomParticipantSummary[];
}

export interface IRoomParticipant {
  id: string;
  roomId: string;
  userId: string | null;
  displayName: string;
  status: ParticipantStatus;
  livekitIdentity: string | null;
  reservedAt: string | null;
  createdAt: string;
  updatedAt: string;
  firstJoinedAt: string | null;
  lastJoinedAt: string | null;
  disconnectedAt: string | null;
  leftAt: string | null;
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

export interface IRoomParticipantsPage {
  items: readonly IRoomParticipant[];
  meta: IPaginationMeta;
}

export interface IRoomsQuery {
  search?: string;
  status?: RoomStatus;
}

export interface ICreateRoomRequest {
  topic: string;
  maxParticipants: number;
  scheduledStartAt: string;
  scheduledEndAt: string;
  password?: string;
}
