import type { FieldErrors, FieldValues } from 'react-hook-form';

import { ZodError } from 'zod';

const getFirstErrorMessage = (
  error: FieldErrors<FieldValues> | ZodError | unknown,
): string | undefined => {
  if (error instanceof ZodError) {
    return error.issues.find((issue) => issue.message.length > 0)?.message;
  }

  if (error && typeof error === 'object') {
    if ('message' in error) {
      const { message } = error as { message?: unknown };

      if (typeof message === 'string' && message.length > 0) {
        return message;
      }
    }

    for (const value of Object.values(error as Record<string, unknown>)) {
      if (value) {
        const nestedMessage = getFirstErrorMessage(value);

        if (nestedMessage) {
          return nestedMessage;
        }
      }
    }
  }
};

export default getFirstErrorMessage;
