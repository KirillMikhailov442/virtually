import { getScheduleDurationMs, isCalendarDate, isStartNotInPast } from '../lib/call-date';
import {
  DATE_PATTERN,
  MAX_PARTICIPANTS,
  MAX_TOPIC_LENGTH,
  MIN_CALL_DURATION_MS,
  MIN_PARTICIPANTS,
  TIME_PATTERN,
} from './create-call.const';
import type { TFunction } from 'i18next';
import { z } from 'zod';

export const createCallSchema = (t: TFunction) =>
  z
    .object({
      name: z
        .string()
        .trim()
        .min(1, t('createCall.errors.nameRequired'))
        .max(MAX_TOPIC_LENGTH, t('createCall.errors.nameTooLong')),
      startDate: z.string(),
      startTime: z.string(),
      endDate: z.string(),
      endTime: z.string(),
      maxParticipants: z
        .number()
        .int(t('createCall.errors.participantsRange'))
        .min(MIN_PARTICIPANTS, t('createCall.errors.participantsRange'))
        .max(MAX_PARTICIPANTS, t('createCall.errors.participantsRange')),
      password: z.string(),
      mode: z.enum(['schedule', 'now']),
    })
    .superRefine((data, ctx) => {
      if (data.mode === 'now') {
        return;
      }

      const isStartDateValid = DATE_PATTERN.test(data.startDate) && isCalendarDate(data.startDate);

      if (!isStartDateValid) {
        ctx.addIssue({ code: 'custom', message: t('createCall.errors.dateInvalid'), path: ['startDate'] });

        return;
      }

      const isEndDateValid = DATE_PATTERN.test(data.endDate) && isCalendarDate(data.endDate);

      if (!isEndDateValid) {
        ctx.addIssue({ code: 'custom', message: t('createCall.errors.dateInvalid'), path: ['endDate'] });

        return;
      }

      if (!TIME_PATTERN.test(data.startTime)) {
        ctx.addIssue({ code: 'custom', message: t('createCall.errors.timeInvalid'), path: ['startTime'] });

        return;
      }

      if (!TIME_PATTERN.test(data.endTime)) {
        ctx.addIssue({ code: 'custom', message: t('createCall.errors.timeInvalid'), path: ['endTime'] });

        return;
      }

      if (!isStartNotInPast(data.startDate, data.startTime)) {
        ctx.addIssue({ code: 'custom', message: t('createCall.errors.startPast'), path: ['startTime'] });
      }

      const durationMs = getScheduleDurationMs(data.startDate, data.startTime, data.endDate, data.endTime);

      if (durationMs === null) {
        return;
      }

      if (durationMs <= 0) {
        ctx.addIssue({ code: 'custom', message: t('createCall.errors.timeOrder'), path: ['endTime'] });

        return;
      }

      if (durationMs < MIN_CALL_DURATION_MS) {
        ctx.addIssue({ code: 'custom', message: t('createCall.errors.durationTooShort'), path: ['endTime'] });
      }
    });

export type CreateCallFormValues = z.infer<ReturnType<typeof createCallSchema>>;
