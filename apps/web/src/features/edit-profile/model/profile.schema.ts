import type { TFunction } from 'i18next';
import { z } from 'zod';

import { MAX_EMAIL_LENGTH, MAX_NAME_LENGTH } from '@entities/user';

export const profileSchema = (t: TFunction) =>
  z.object({
    surname: z
      .string()
      .min(1, t('profileModal.errors.lastNameRequired'))
      .max(MAX_NAME_LENGTH, t('profileModal.errors.lastNameTooLong')),
    name: z
      .string()
      .min(1, t('profileModal.errors.firstNameRequired'))
      .max(MAX_NAME_LENGTH, t('profileModal.errors.firstNameTooLong')),
    email: z
      .string()
      .min(1, t('profileModal.errors.emailRequired'))
      .max(MAX_EMAIL_LENGTH, t('profileModal.errors.emailTooLong'))
      .pipe(z.email(t('profileModal.errors.emailInvalid'))),
  });

export type ProfileFormValues = z.infer<ReturnType<typeof profileSchema>>;
