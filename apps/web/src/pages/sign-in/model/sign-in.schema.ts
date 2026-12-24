import type { TFunction } from 'i18next';
import { z } from 'zod';

import { MAX_EMAIL_LENGTH, MAX_PASSWORD_LENGTH } from '@entities/user';

export const signInSchema = (t: TFunction) =>
  z.object({
    email: z
      .string()
      .min(1, t('signIn.errors.emailRequired'))
      .max(MAX_EMAIL_LENGTH, t('signIn.errors.emailTooLong'))
      .pipe(z.email(t('signIn.errors.emailInvalid'))),
    password: z
      .string()
      .min(1, t('signIn.errors.passwordRequired'))
      .max(MAX_PASSWORD_LENGTH, t('signIn.errors.passwordTooLong', { max: MAX_PASSWORD_LENGTH })),
  });

export type SignInFormValues = z.infer<ReturnType<typeof signInSchema>>;
