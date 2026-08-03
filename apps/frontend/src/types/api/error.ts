import type z from 'zod';

export interface ApiError {
  statusCode: number;
  message: string;
  errors: z.core.$ZodIssue[];
  key?: string;
}
