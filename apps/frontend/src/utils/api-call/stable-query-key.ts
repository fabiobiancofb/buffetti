import type { ApiCall, ApiRequest } from '@buffetti/types/call';

type ApiKey<T extends ApiCall> = readonly [T['method'], string, ApiRequest<T>?];

export const stableQueryKey = <T extends ApiCall>(
  def: T,
  req?: ApiRequest<T>,
): ApiKey<T> =>
  [
    def.method,
    typeof def.path === 'string' ? def.path : def.path(...(req?.args ?? [])),
    req,
  ] as const;
