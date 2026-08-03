import type { IsEqual } from 'type-fest';

import { z } from 'zod';

export type AssertExhaustive<T, U extends readonly T[]> =
  IsEqual<T, U[number]> extends true
    ? true
    : { error: 'Missing values in array'; missing: Exclude<T, U[number]> };

export const commonString = () =>
  z.string().trim().min(2).max(255) satisfies z.ZodType<string>;
