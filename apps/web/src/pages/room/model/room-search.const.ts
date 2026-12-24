import { z } from 'zod';

export const ROOM_SEARCH_SCHEMA = z.object({
  count: z.coerce.number().int().min(1).max(24).optional(),
});
