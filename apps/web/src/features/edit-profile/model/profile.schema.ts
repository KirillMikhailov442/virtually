import { MAX_EMAIL_LENGTH, MAX_NAME_LENGTH } from './profile.const';
import type { TFunction } from 'i18next';
import { z } from 'zod';

export const profileSchema = (t: TFunction) =>
  z.object({
    lastName: z
      .string()
      .min(1, t('profileModal.errors.lastNameRequired'))
      .max(MAX_NAME_LENGTH, t('profileModal.errors.lastNameTooLong')),
    firstName: z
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
