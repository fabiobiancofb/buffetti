import type { Simplify } from 'type-fest';
import type { z } from 'zod';

export { default as Auth } from './auth';

// oxlint-disable-next-line typescript/no-empty-interface
interface Empty {}

// oxlint-disable-next-line typescript/no-explicit-any
type ExtractArgs<T extends { path: string | ((...args: any[]) => string) }> =
  T['path'] extends (...args: infer A) => string
    ? A extends []
      ? { args?: [] }
      : { args: A }
    : { args?: [] };

type ExtractZod<T, K extends string> = K extends keyof T
  ? NonNullable<T[K]> extends z.ZodType
    ? Record<K, z.input<NonNullable<T[K]>>>
    : Empty
  : Empty;

export type ApiCall = {
  // oxlint-disable-next-line typescript/no-explicit-any
  path: string | ((...args: any[]) => string);
  query?: z.ZodType;
  response?: z.ZodType;
} & (
  | {
      method: 'GET' | 'HEAD' | 'DELETE';
    }
  | {
      method: 'POST' | 'PUT' | 'PATCH';
      body?: z.ZodType;
    }
);

export type ApiRequest<T extends ApiCall> = Simplify<
  ExtractArgs<T> & ExtractZod<T, 'query'> & ExtractZod<T, 'body'>
>;

export type ApiResponse<TDef extends ApiCall> =
  TDef['response'] extends z.ZodType ? z.infer<TDef['response']> : void;

export const defineApi = <T extends ApiCall>(config: T): Simplify<T> => config;
