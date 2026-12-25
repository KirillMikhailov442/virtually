import type { CreateCallFormValues } from '../model/create-call.schema';
import { getNowSchedule, toScheduledDateTime } from './call-date';

import type { ICreateRoomRequest } from '@entities/room';

export const toCreateRoomRequest = (values: CreateCallFormValues): ICreateRoomRequest => {
  const schedule =
    values.mode === 'now'
      ? getNowSchedule()
      : {
          startAt: toScheduledDateTime(values.startDate, values.startTime),
          endAt: toScheduledDateTime(values.endDate, values.endTime),
        };

  const request: ICreateRoomRequest = {
    topic: values.name,
    maxParticipants: values.maxParticipants,
    scheduledStartAt: schedule.startAt,
    scheduledEndAt: schedule.endAt,
  };

  if (values.password.length > 0) {
    request.password = values.password;
  }

  return request;
};
