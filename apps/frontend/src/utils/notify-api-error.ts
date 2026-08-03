import i18n from 'i18next';
import { ZodError } from 'zod';

import { isAlreadyDeletedResourceError } from './data-sync/already-deleted-resource-error';
import getFirstErrorMessage from './get-first-error-message';
import { isApiError, isHttpError } from './is-api-error';
import { showNotification } from './notifications';
import { isVersionConflictError } from './version-conflict';

export interface ApiErrorNotification {
  title: string;
  message: string;
}
const t = i18n.t as unknown as (key: string) => string;

/** HTTP statuses reported globally by the interceptor (see route guard). */
const isGloballyNotified = (status?: number): boolean =>
  status === 401 ||
  status === 403 ||
  status === 404 ||
  status === 413 ||
  (status != null && status >= 500);

/** Base i18n key for each handled HTTP status. */
const STATUS_I18N_KEY: Record<number, string> = {
  400: 'bad_request',
  401: 'unauthorized',
  403: 'forbidden',
  404: 'not_found',
  413: 'payload_too_large',
};

/** Maps an HTTP status to an i18n user-facing title and message. */
export const getHttpErrorNotification = (
  status?: number,
): ApiErrorNotification => {
  const key =
    (status != null && STATUS_I18N_KEY[status]) ??
    (status != null && status >= 500 ? 'server' : 'generic');

  return {
    title: t(`error.http.${key}_title`),
    message: t(`error.http.${key}`),
  };
};

/**
 * Derives a user notification from any error (Zod, Axios, or unknown),
 * preferring available specific messages (Zod validation or the backend
 * message for 400 errors).
 */
export const getApiErrorNotification = (
  error: unknown,
): ApiErrorNotification => {
  if (error instanceof ZodError) {
    return {
      title: t('error.http.bad_request_title'),
      message: getFirstErrorMessage(error) ?? t('error.http.bad_request'),
    };
  }

  if (isApiError(error)) {
    const status = error.response?.status;
    const base = getHttpErrorNotification(status);
    const backendMessage = error.response?.data?.message;
    return status === 400 && backendMessage
      ? { ...base, message: backendMessage }
      : base;
  }

  return getHttpErrorNotification();
};

/**
 * Shows the appropriate error notification for an API error.
 *
 * Remains silent for statuses already reported globally by the interceptor
 * (401/403/404/5xx), so it can be used in any `catch` without creating duplicate
 * notifications. Handles Zod validation, 400, network, and unknown errors locally.
 */
export const notifyApiError = (
  error: unknown,
  overrides?: Partial<ApiErrorNotification>,
): void => {
  if (isAlreadyDeletedResourceError(error)) return;
  if (isVersionConflictError(error)) return;

  if (isHttpError(error) && isGloballyNotified(error.response?.status)) {
    return;
  }
  showNotification('error', {
    ...getApiErrorNotification(error),
    ...overrides,
  });
};

/**
 * Wraps an async action (for example, `onConfirm`/`onClick` handlers that call
 * `apiCall` outside forms), showing an error notification if it fails.
 * Prevents errors from remaining silent when there is no `try/catch`.
 */
export const withApiErrorNotification =
  <TArgs extends unknown[]>(action: (...args: TArgs) => Promise<unknown>) =>
  async (...args: TArgs): Promise<void> => {
    try {
      await action(...args);
    } catch (error) {
      notifyApiError(error);
    }
  };
