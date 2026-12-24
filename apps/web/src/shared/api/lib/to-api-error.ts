import { ApiError } from './api-error';
import { isApiErrorBody } from './is-api-error-body';
import type { AxiosError } from 'axios';

export const toApiError = (error: AxiosError): ApiError | AxiosError => {
  const data = error.response?.data;

  if (isApiErrorBody(data)) {
    return new ApiError(data);
  }

  return error;
};
