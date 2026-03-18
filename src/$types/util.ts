import type { IsEqual } from 'type-fest';

import { z } from 'zod';

export type AssertExhaustive<T, U extends readonly T[]> =
  IsEqual<T, U[number]> extends true
    ? true
    : { error: 'Missing values in array'; missing: Exclude<T, U[number]> };

// oxlint-disable-next-line no-magic-numbers
export const commonString = () => z.string().trim().min(2).max(255);
