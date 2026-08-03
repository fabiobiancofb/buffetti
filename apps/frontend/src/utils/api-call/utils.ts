// oxlint-disable func-style
import type { ApiCall, ApiRequest } from '@buffetti/types/call';
import type z from 'zod';

export function buildPath<T extends ApiCall>(
  def: T,
  req: ApiRequest<T>,
): string {
  if (typeof def.path === 'string') return def.path;
  const args = 'args' in req ? (req.args ?? []) : [];
  return def.path(...args);
}

export function parseIfZod<TOut>(
  schema: z.ZodType | undefined,
  value: unknown,
): TOut {
  if (!schema) return value as TOut;
  const res = schema.safeParse(value);

  if (res.success) return res.data as TOut;
  throw res.error;
}
