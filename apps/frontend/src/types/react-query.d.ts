import type {} from '@tanstack/react-query';

// export interface ReactQueryParams {
//   skip?: number;
//   take?: number;
//   params?: Record<string, unknown>;
//   // schema: ZodType;
// }

// type QueryKey = string;
// type QueryEndpoint = string;
// type CustomQueryKey =
//   | [QueryKey, QueryEndpoint, ReactQueryParams]
//   | [QueryKey, QueryEndpoint]
//   | [QueryKey];

declare module '@tanstack/react-query' {
  // interface Register {
  //   queryKey: CustomQueryKey;
  // }
  interface InitialPageParam<TPageParam = number> {
    initialPageParam?: TPageParam;
  }
}
