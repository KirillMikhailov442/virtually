import type { RoomStatus } from '@entities/room';

export type RoomsStatusFilter = RoomStatus | 'all';

export interface IRoomsFilters {
  status: RoomsStatusFilter;
  search: string;
}

export interface IRoomsStatusFilterItem {
  status: RoomsStatusFilter;
  label: string;
}
