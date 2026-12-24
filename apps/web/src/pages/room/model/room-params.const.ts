import { z } from 'zod';

export const ROOM_PARAMS_SCHEMA = z.object({ roomId: z.string().min(1) });
