// oxlint-disable func-style
import type { ApiCall, ApiRequest, ApiResponse } from '@buffetti/types/call';

import { type AxiosRequestConfig } from 'axios';
import { z, ZodError } from 'zod';

import type { ApiError } from '@/types/api/error';
import type { HasRequiredKeys } from '@/types/utils';

import { api } from '@/config/react-query';
import AlreadyDeletedResourceError from '@/utils/data-sync/already-deleted-resource-error';
import BlockedResourceError from '@/utils/data-sync/blocked-resource-error';
import { isBlocked } from '@/utils/data-sync/blocked-resources';
import { isDeleted } from '@/utils/data-sync/deleted-resources';
import { showAlreadyDeletedNotification } from '@/utils/data-sync/show-already-deleted-notification';
import { isApiError } from '@/utils/is-api-error';
import {
  isVersionConflictError,
  showVersionConflictModal,
} from '@/utils/version-conflict';

import { onMutationSuccess } from './invalidate-by-path';
import { buildPath, parseIfZod } from './utils';

const MUTATING_METHODS = new Set(['POST', 'PUT', 'PATCH', 'DELETE']);

type ApiCallConfig = Omit<
  AxiosRequestConfig,
  'url' | 'method' | 'params' | 'data'
>;

type ApiCallArgs<T extends ApiCall> =
  HasRequiredKeys<ApiRequest<T>> extends true
    ? [req: ApiRequest<T>, config?: ApiCallConfig]
    : [req?: ApiRequest<T>, config?: ApiCallConfig];

export const reMapZodError = (error: ZodError): ZodError => {
  const { customError: errorMap } = z.config();

  if (!errorMap) {
    return error;
  }

  for (let i = 0; i < error.issues.length; i++) {
    const issue = error.issues[i];
    const m = errorMap(issue as z.core.$ZodRawIssue);
    if (m) {
      error.issues[i] = {
        ...issue,
        message: typeof m === 'string' ? m : m.message,
      };
    }
  }

  return error;
};

const getResponseZodError = (error: unknown): ZodError | undefined => {
  if (!isApiError(error) || !error.response?.data) return;

  const responseError = error.response.data as ApiError;
  if (!responseError.errors || !Array.isArray(responseError.errors)) return;

  try {
    return reMapZodError(new ZodError(responseError.errors));
  } catch {
    // Ignore malformed validation errors from an API response.
  }
};

export async function apiCall<T extends ApiCall>(
  def: T,
  ...args: ApiCallArgs<T>
): Promise<ApiResponse<T>> {
  const [req = {} as ApiRequest<T>, config] = args;
  const url = buildPath(def, req);

  if (def.method === 'DELETE' && isDeleted(url)) {
    showAlreadyDeletedNotification(url);
    throw new AlreadyDeletedResourceError(url);
  }

  if (def.method === 'GET' && isBlocked(url)) {
    throw new BlockedResourceError(url);
  }

  const params = 'query' in req ? parseIfZod(def.query, req.query) : undefined;

  const data =
    'body' in req && 'body' in def ? parseIfZod(def.body, req.body) : undefined;

  try {
    const response = await api.request({
      url,
      method: def.method,
      params,
      data,
      ...config,
    });

    if (MUTATING_METHODS.has(def.method)) onMutationSuccess(def.method, url);

    if (response.status === 204) {
      return undefined as ApiResponse<T>;
    }

    return parseIfZod<ApiResponse<T>>(def.response, response.data);
  } catch (error) {
    const zodError = getResponseZodError(error);
    if (zodError) {
      if (isVersionConflictError(zodError)) showVersionConflictModal();
      // oxlint-disable-next-line no-throw-literal
      throw zodError;
    }
    throw error;
  }
}
