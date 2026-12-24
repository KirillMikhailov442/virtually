import type { TFunction } from 'i18next';
import { z } from 'zod';

import {
  MAX_EMAIL_LENGTH,
  MAX_NAME_LENGTH,
  MAX_PASSWORD_LENGTH,
  MIN_PASSWORD_LENGTH,
  NAME_PATTERN,
  PASSWORD_DIGIT_PATTERN,
  PASSWORD_LETTER_PATTERN,
} from '@entities/user';

export const signUpSchema = (t: TFunction) =>
  z.object({
    firstName: z
      .string()
      .min(1, t('signUp.errors.firstNameRequired'))
      .max(MAX_NAME_LENGTH, t('signUp.errors.nameTooLong'))
      .regex(NAME_PATTERN, t('signUp.errors.nameInvalid')),
    lastName: z
      .string()
      .min(1, t('signUp.errors.lastNameRequired'))
      .max(MAX_NAME_LENGTH, t('signUp.errors.nameTooLong'))
      .regex(NAME_PATTERN, t('signUp.errors.nameInvalid')),
    email: z
      .string()
      .min(1, t('signUp.errors.emailRequired'))
      .max(MAX_EMAIL_LENGTH, t('signUp.errors.emailTooLong'))
      .pipe(z.email(t('signUp.errors.emailInvalid'))),
    password: z
      .string()
      .min(1, t('signUp.errors.passwordRequired'))
      .min(MIN_PASSWORD_LENGTH, t('signUp.errors.passwordTooShort', { min: MIN_PASSWORD_LENGTH }))
      .max(MAX_PASSWORD_LENGTH, t('signUp.errors.passwordTooLong', { max: MAX_PASSWORD_LENGTH }))
      .regex(PASSWORD_LETTER_PATTERN, t('signUp.errors.passwordNoLetter'))
      .regex(PASSWORD_DIGIT_PATTERN, t('signUp.errors.passwordNoDigit')),
  });

export type SignUpFormValues = z.infer<ReturnType<typeof signUpSchema>>;
