import type { ApiCall, ApiRequest, ApiResponse } from '@buffetti/types/call';
import type { ZodError } from 'zod';

import {
  useQuery,
  type QueryKey,
  type UseQueryOptions,
} from '@tanstack/react-query';

import type {
  ApiCallArgsObject,
  ApiCallQueryObject,
  ApiQueryCall,
} from '@/types/api/api-call.type';
import type { HasRequiredKeys } from '@/types/utils';

import { apiCall } from '@/utils';
import { stableQueryKey } from '@/utils/api-call/stable-query-key';
import { isBlockedResourceTree } from '@/utils/data-sync/blocked-resources';
import { isDeletedResourceTree } from '@/utils/data-sync/deleted-resources';

export type UseApiQueryBaseOptions<T extends ApiCall> = Omit<
  UseQueryOptions<ApiResponse<T>, Error | ZodError, ApiResponse<T>, QueryKey>,
  'queryKey' | 'queryFn'
>;
export type UseApiQueryOptions<T extends ApiQueryCall> =
  UseApiQueryBaseOptions<T> & ApiCallQueryObject<T> & ApiCallArgsObject<T>;

type UseApiQueryParams<T extends ApiQueryCall> =
  HasRequiredKeys<ApiRequest<T>> extends true
    ? [options: UseApiQueryOptions<T>]
    : [options?: UseApiQueryOptions<T>];

export default function useApiQuery<T extends ApiQueryCall>(
  def: T,
  ...rest: UseApiQueryParams<T>
) {
  const options = rest[0] ?? ({} as UseApiQueryOptions<T>);
  const args = 'args' in options ? options.args : undefined;
  const query = 'query' in options ? options.query : undefined;
  const reactQueryOptions = { ...options };
  if ('args' in reactQueryOptions) delete reactQueryOptions.args;
  if ('query' in reactQueryOptions) delete reactQueryOptions.query;

  const req =
    args !== undefined || query !== undefined
      ? ({
          ...(args !== undefined ? { args } : {}),
          ...(query !== undefined ? { query } : {}),
        } as ApiRequest<T>)
      : undefined;
  const queryKey = stableQueryKey<T>(def, req);
  const path = String(queryKey[1]);
  const isDeletedQuery = def.method === 'GET' && isDeletedResourceTree(path);
  const isBlockedQuery = def.method === 'GET' && isBlockedResourceTree(path);

  const result = useQuery({
    queryKey,
    queryFn: () => apiCall<T>(def, req as unknown as ApiRequest<T>),
    ...reactQueryOptions,
    enabled:
      (reactQueryOptions.enabled ?? true) && !isDeletedQuery && !isBlockedQuery,
  });

  if (result.isError && reactQueryOptions.throwOnError !== false) {
    throw result.error;
  }

  return result;
}
