import { isCalendarDate, isNotBeforeToday } from '../lib/call-date';
import { DATE_PATTERN, TIME_PATTERN } from './create-call.const';
import type { TFunction } from 'i18next';
import { z } from 'zod';

import { parseTimeToMinutes } from '@shared/lib';

export const createCallSchema = (t: TFunction) =>
  z
    .object({
      name: z.string().min(1, t('createCall.errors.nameRequired')),
      date: z
        .string()
        .regex(DATE_PATTERN, t('createCall.errors.dateInvalid'))
        .refine(isCalendarDate, t('createCall.errors.dateInvalid'))
        .refine(isNotBeforeToday, t('createCall.errors.datePast')),
      from: z.string().regex(TIME_PATTERN, t('createCall.errors.timeInvalid')),
      to: z.string().regex(TIME_PATTERN, t('createCall.errors.timeInvalid')),
      link: z.string(),
      record: z.boolean(),
    })
    .refine((data) => parseTimeToMinutes(data.from) < parseTimeToMinutes(data.to), {
      message: t('createCall.errors.timeOrder'),
      path: ['to'],
    });

export type CreateCallFormValues = z.infer<ReturnType<typeof createCallSchema>>;
