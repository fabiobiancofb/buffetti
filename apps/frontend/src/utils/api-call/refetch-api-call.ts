import type { ApiCall } from '@buffetti/types/call';

import { queryClient } from '@/config/react-query';

import { stableQueryKey } from './stable-query-key';

// type RefetchApiCallArgs<T extends ApiCall> =
//   HasRequiredKeys<ApiRequest<T>> extends true
//     ? [req: ApiRequest<T>]
//     : [req?: ApiRequest<T>];

const refetchApiCall = <T extends ApiCall>(
  def: T,
  //...args: RefetchApiCallArgs<T>
) =>
  queryClient.refetchQueries({
    queryKey: stableQueryKey(
      def,
      //req.args != null || 'query' in req ? req : undefined,
    ).filter((e) => e != null),
  });
export default refetchApiCall;
