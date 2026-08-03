import { isAxiosError, type AxiosError } from 'axios';

import type { ApiError } from '@/types/api/error';

export const isHttpError = (error: unknown): error is AxiosError =>
  isAxiosError(error);

export const isApiError = (error: unknown): error is AxiosError<ApiError> =>
  isAxiosError<ApiError>(error);
