import { z } from 'zod';

export const lobbyCallIdSchema = z.object({ callId: z.uuid() });
