import type { ZodError } from 'zod';

import { type ApiRequest, type ApiResponse } from '@buffetti/types/call';
import {
  useInfiniteQuery,
  type InfiniteData,
  type QueryKey,
  type UseInfiniteQueryOptions,
} from '@tanstack/react-query';

import type {
  ApiCallArgsObject,
  ApiCallQueryObject,
  CursorApiQueryCall,
  CursorQueryParam,
} from '@/types/api/api-call.type';
import type { HasRequiredKeys } from '@/types/utils';

import { apiCall } from '@/utils';
import { stableQueryKey } from '@/utils/api-call/stable-query-key';

export type InfiniteQueryBaseOptions<TApiQuery extends CursorApiQueryCall> =
  Omit<
    UseInfiniteQueryOptions<
      ApiResponse<TApiQuery>,
      Error | ZodError,
      InfiniteData<ApiResponse<TApiQuery>>,
      QueryKey,
      CursorQueryParam<TApiQuery>
    >,
    'queryKey' | 'queryFn' | 'getNextPageParam'
  >;

export type InfiniteQueryOptions<TApiQuery extends CursorApiQueryCall> =
  InfiniteQueryBaseOptions<TApiQuery> &
    ApiCallArgsObject<TApiQuery> &
    ApiCallQueryObject<TApiQuery>;

type UseInfiniteApiQueryParams<TApiQuery extends CursorApiQueryCall> =
  HasRequiredKeys<InfiniteQueryOptions<TApiQuery>> extends true
    ? [options: InfiniteQueryOptions<TApiQuery>]
    : [options?: InfiniteQueryOptions<TApiQuery>];

export default function useInfiniteApiQuery<
  TApiQuery extends CursorApiQueryCall,
>(def: TApiQuery, ...rest: UseInfiniteApiQueryParams<TApiQuery>) {
  const options = rest[0] ?? ({} as InfiniteQueryOptions<TApiQuery>);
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
        } as ApiRequest<TApiQuery>)
      : undefined;

  const queryKey = stableQueryKey<TApiQuery>(def, req);
  const result = useInfiniteQuery({
    queryKey,
    queryFn: ({ pageParam }) =>
      apiCall<TApiQuery>(def, {
        ...req,
        query: {
          // oxlint-disable-next-line unicorn/no-useless-fallback-in-spread
          ...(query ?? {}),
          cursor: pageParam,
        },
      } as unknown as ApiRequest<TApiQuery>),
    getNextPageParam: (lastPage) =>
      lastPage?.cursor as CursorQueryParam<TApiQuery>,
    ...reactQueryOptions,
  });

  if (result.isError) {
    throw result.error;
  }

  return result;
}
