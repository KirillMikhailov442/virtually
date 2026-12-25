import { ROOMS_FILTER_DEFAULTS, ROOMS_STATUS_ALL } from './rooms-filters.const';
import { z } from 'zod';

import { RoomStatus } from '@entities/room';

export const roomsSearchSchema = z.object({
  status: z
    .union([z.enum(RoomStatus), z.literal(ROOMS_STATUS_ALL)])
    .catch(ROOMS_FILTER_DEFAULTS.status)
    .optional(),
  search: z.string().catch(ROOMS_FILTER_DEFAULTS.search).optional(),
});

export type RoomsSearch = z.infer<typeof roomsSearchSchema>;
