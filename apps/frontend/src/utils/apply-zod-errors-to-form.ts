// oxlint-disable no-nested-ternary
import type { FieldPath, FieldValues, UseFormSetError } from 'react-hook-form';
import type { ZodError } from 'zod';

const applyZodErrorToForm = <T extends FieldValues>(
  error: ZodError,
  setError: UseFormSetError<T>,
  mapKeys?: Record<string, string> | ((path: string) => string),
) => {
  for (const issue of error.issues) {
    const path = issue.path.join('.') as FieldPath<T>;

    if (!path) {
      setError('root', {
        type: issue.code,
        message: issue.message,
      });
      // oxlint-disable-next-line no-continue
      continue;
    }

    const mappedPath = mapKeys
      ? typeof mapKeys === 'function'
        ? mapKeys(path)
        : mapKeys[path]
      : path;

    setError(mappedPath as FieldPath<T>, {
      type: issue.code,
      message: issue.message,
    });
  }
};

export default applyZodErrorToForm;
