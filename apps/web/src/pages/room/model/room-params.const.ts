import { z } from 'zod';

export const roomParamsSchema = z.object({ roomId: z.string().min(1) });
