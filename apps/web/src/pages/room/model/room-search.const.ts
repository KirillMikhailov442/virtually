import { z } from 'zod';

export const roomSearchSchema = z.object({
  count: z.coerce.number().int().min(1).max(24).optional(),
});
