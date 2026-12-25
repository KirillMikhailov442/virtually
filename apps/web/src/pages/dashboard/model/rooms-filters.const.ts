import type { RoomsStatusFilter } from '../types';

import { RoomStatus } from '@entities/room';

export const ROOMS_STATUS_ALL = 'all' as const;

export const ROOMS_STATUS_FILTERS: readonly RoomsStatusFilter[] = [ROOMS_STATUS_ALL, ...Object.values(RoomStatus)];

export const ROOMS_FILTER_DEFAULTS = {
  status: ROOMS_STATUS_ALL,
  search: '',
} as const;
