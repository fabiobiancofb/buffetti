import type { FieldValues, UseFormSetError } from 'react-hook-form';

import { ZodError } from 'zod';

import applyZodErrorToForm from './apply-zod-errors-to-form';
import { notifyApiError } from './notify-api-error';
import { isVersionConflictError } from './version-conflict';

interface HandleFormErrorOptions {
  /**
   * Shows a toast with the first validation message in addition to inline
   * errors. Ensures feedback even when the invalid field is not visible
   * (another tab, derived field, etc.). Default: `true`.
   */
  notify?: boolean;
}

const handleFormError = <T extends FieldValues>(
  error: unknown,
  setError: UseFormSetError<T>,
  mapKeys?: Record<string, string> | ((path: string) => string),
  options?: HandleFormErrorOptions,
): ZodError => {
  // Map only validation errors (ZodError) to the form; other errors
  // (401/403/404/5xx, network) are handled globally by interceptor/ErrorBoundary.
  if (!(error instanceof ZodError)) {
    throw error;
  }

  if (isVersionConflictError(error)) return error;

  applyZodErrorToForm(error, setError, mapKeys);

  if (options?.notify !== false) {
    notifyApiError(error);
  }

  return error;
};

export default handleFormError;
