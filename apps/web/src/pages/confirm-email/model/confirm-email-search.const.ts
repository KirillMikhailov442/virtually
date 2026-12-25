import { z } from 'zod';

export const confirmEmailSearchSchema = z.object({
  token: z.string().optional().catch(undefined),
});
