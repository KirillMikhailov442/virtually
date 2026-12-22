import { z } from 'zod';

export const LOBBY_CALL_ID_SCHEMA = z.object({ callId: z.uuid() });
