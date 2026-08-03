import type { AxiosError } from 'axios';
import type { ApiError } from 'types/api/error.ts';

import { Login, Logout, Me, Refresh } from '@buffetti/types/call/auth';
import * as Sentry from '@sentry/react';
import getUnauthorizedKind from '@utils/get-unauthorized-kind';
import i18n from 'i18next';
import { create } from 'zustand';

import { apiCall } from '@/utils';
import { clearBlocked } from '@/utils/data-sync/blocked-resources';
import { showNotification } from '@/utils/notifications';

import type { AuthStoreType, AuthStoreValueType } from './auth.type';

let refreshPromise: Promise<void> | null = null;
let silentLoginPromise: Promise<void> | null = null;

const initialValue: AuthStoreValueType = {
  isInitialized: false,
  user: undefined,
};

export const useAuth = create<AuthStoreType>()((set, get) => ({
  authType: undefined,
  ...initialValue,
  login: async (nickname, password) => {
    try {
      const user = await apiCall(Login, {
        body: {
          nickname,
          password,
        },
      });

      clearBlocked();
      set({
        isInitialized: true,
        user,
      });
      Sentry.setUser({
        // email: user.email,
        id: user.id,
        ip_address: '{{auto}}',
      });

      return user;
    } catch (error) {
      set({
        user: undefined,
      });
      throw error;
    }
  },
  silentLogin: () => {
    silentLoginPromise ??= (async () => {
      try {
        const user = await apiCall(Me);
        set({
          isInitialized: true,
          user,
        });
        Sentry.setUser({
          // email: user.email,
          id: user.id,
          ip_address: '{{auto}}',
        });
      } catch (error) {
        const axiosError = error as AxiosError<ApiError>;
        if (
          axiosError.response?.status === 401 &&
          getUnauthorizedKind(axiosError.response?.data) === 'token_expired'
        ) {
          await get().refreshSession();
          return;
        }

        set({
          isInitialized: true,
          user: undefined,
        });
      } finally {
        silentLoginPromise = null;
      }
    })();
    return silentLoginPromise;
  },
  logout: async (removeSession = true) => {
    try {
      if (removeSession) {
        await apiCall(Logout);
      }
    } finally {
      Sentry.setUser(null);
      set({
        isInitialized: true,
        user: undefined,
      });
    }
  },
  refreshSession: () => {
    refreshPromise ??= (async () => {
      try {
        const user = await apiCall(Refresh);
        clearBlocked();
        set({
          isInitialized: true,
          user,
        });
      } catch (error) {
        showNotification('error', { message: i18n.t('settings.unauthorized') });
        set({
          user: undefined,
          isInitialized: true,
        });
        console.error('Refresh session failed', error);
        throw error;
      } finally {
        refreshPromise = null;
      }
    })();

    return refreshPromise;
  },
  updateUser: (user) => {
    set({ user });
  },
  invalidateCache: () => {
    set({
      isInitialized: false,
      user: undefined,
    });
  },
}));
