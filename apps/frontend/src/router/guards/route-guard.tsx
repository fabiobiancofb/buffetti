import type { AxiosError } from 'axios';
import type { ApiError } from 'types/api/error.ts';

import { Maintenance } from '@buffetti/types/call/setting';
import { api, queryClient } from '@config/react-query.ts';
import * as Sentry from '@sentry/react';
import { useAuth } from '@store/auth/auth.store.ts';
import getUnauthorizedKind from '@utils/get-unauthorized-kind';
import {
  memo,
  useEffect,
  useLayoutEffect,
  type PropsWithChildren,
} from 'react';

import { stableQueryKey } from '@/utils/api-call/stable-query-key';
import { isBlocked, markBlocked } from '@/utils/data-sync/blocked-resources';
import { showNotification } from '@/utils/notifications';
import { getHttpErrorNotification } from '@/utils/notify-api-error';

const RouteGuard = ({ children }: PropsWithChildren) => {
  const isInitialized = useAuth((state) => state.isInitialized);
  const silentLogin = useAuth((state) => state.silentLogin);
  const refreshSession = useAuth((state) => state.refreshSession);
  const logout = useAuth((state) => state.logout);
  useEffect(() => {
    if (isInitialized) {
      return;
    }

    silentLogin();
  }, [isInitialized, silentLogin]);

  useLayoutEffect(() => {
    if (!isInitialized) {
      return;
    }

    api.interceptors.request.clear();
    api.interceptors.response.clear();

    api.interceptors.response.use(
      (res) => res,
      // oxlint-disable-next-line promise/prefer-await-to-callbacks
      async (error: AxiosError<ApiError>) => {
        if (!error.response) {
          throw error;
        }
        const originalRequest = error.config!;
        const { status } = error.response;

        if (status === 503 && error.response.data?.key === 'maintenance') {
          queryClient.setQueryData(stableQueryKey(Maintenance.Get), {
            active: true,
            message: error.response.data.message ?? null,
          });
          throw error;
        }

        if (
          status === 401 &&
          !originalRequest._retry &&
          getUnauthorizedKind(error.response?.data) === 'token_expired'
        ) {
          originalRequest._retry = true;
          await refreshSession();
          return api(originalRequest);
        }
        if (status === 401) {
          showNotification('error', {
            ...getHttpErrorNotification(401),
            autoClose: false,
          });

          return logout(false);
        }

        const isGet = originalRequest.method?.toUpperCase() === 'GET';
        const url = originalRequest.url ?? '';

        if (isGet && isBlocked(url)) {
          throw error;
        }

        if (status === 403) {
          showNotification('error', {
            ...getHttpErrorNotification(403),
            autoClose: false,
          });
        } else if (status === 404) {
          showNotification('error', {
            ...getHttpErrorNotification(404),
            autoClose: false,
          });
        } else if (status === 413) {
          showNotification('error', {
            ...getHttpErrorNotification(413),
            autoClose: false,
          });
        } else if (Math.floor(status / 100) === 5) {
          showNotification('error', {
            ...getHttpErrorNotification(status),
            autoClose: false,
          });
          Sentry.captureException(error);
        }
        if (isGet && status >= 400) {
          markBlocked(url);
        }

        throw error;
      },
    );
  }, [isInitialized, refreshSession, logout]);

  if (!isInitialized) {
    return null;
  }
  return children;
};

export default memo(RouteGuard);
