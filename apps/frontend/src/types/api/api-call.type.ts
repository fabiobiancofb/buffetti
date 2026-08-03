import type { ApiCall, ApiRequest, ApiResponse } from '@buffetti/types/call';
import type CursorSchema from '@buffetti/types/cursor/schema';
import type z from 'zod';

type EmptyObject = Record<never, never>;

export type ApiQueryCall = ApiCall & {
  method: 'GET';
};

export type ApiCallQueryObject<T extends ApiCall> =
  'query' extends keyof ApiRequest<T>
    ? Pick<ApiRequest<T>, 'query'>
    : EmptyObject;

export type ApiCallQuery<T extends ApiCall> =
  ApiRequest<T> extends { query: infer TQuery } ? TQuery : never;

export type ApiCallArgsObject<T extends ApiCall> =
  'args' extends keyof ApiRequest<T>
    ? Pick<ApiRequest<T>, 'args'>
    : EmptyObject;

export type CursorApiQueryCall<TSchema extends z.ZodType = z.ZodType> =
  ApiQueryCall & {
    response: ReturnType<typeof CursorSchema<TSchema>>;
  };

export type CursorApiQueryCallData<TApiQuery extends CursorApiQueryCall> =
  ApiResponse<TApiQuery> extends { data: (infer TData)[] } ? TData[] : never;

export type CursorApiQueryCallDataItem<TApiQuery extends CursorApiQueryCall> =
  CursorApiQueryCallData<TApiQuery>[number] extends Record<string, unknown>
    ? CursorApiQueryCallData<TApiQuery>[number]
    : never;

export type TableQuery<TApiQuery extends CursorApiQueryCall> =
  ApiCallQuery<TApiQuery> extends {
    cursor: infer TCursorParam;
    limit: infer TLimitParam;
    sort: infer TSortParam;
    filters: infer TFiltersParam;
  }
    ? {
        cursor: TCursorParam;
        limit: TLimitParam;
        sort: TSortParam;
        filters: TFiltersParam;
      } & ApiCallQuery<TApiQuery>
    : never;

export type CursorQueryParam<TApiQuery extends CursorApiQueryCall> =
  ApiCallQuery<TApiQuery> extends { cursor: infer TCursorParam }
    ? TCursorParam
    : never;

export type LimitQueryParam<TApiQuery extends CursorApiQueryCall> =
  ApiCallQuery<TApiQuery> extends { limit: infer TLimitParam }
    ? TLimitParam
    : never;
