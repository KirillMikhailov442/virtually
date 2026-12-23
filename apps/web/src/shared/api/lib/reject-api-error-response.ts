import { ApiError } from './api-error';
import { isApiErrorBody } from './is-api-error-body';
import type { AxiosResponse } from 'axios';

export const rejectApiErrorResponse = (response: AxiosResponse): AxiosResponse | Promise<AxiosResponse> => {
  if (isApiErrorBody(response.data)) {
    return Promise.reject(new ApiError(response.data, response.status));
  }

  return response;
};
