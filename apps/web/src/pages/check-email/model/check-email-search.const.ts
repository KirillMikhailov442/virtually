import { z } from 'zod';

import { MAX_EMAIL_LENGTH } from '@entities/user';

export const checkEmailSearchSchema = z.object({
  email: z.string().max(MAX_EMAIL_LENGTH).optional().catch(undefined),
});
