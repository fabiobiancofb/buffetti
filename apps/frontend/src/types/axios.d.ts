import type {} from 'axios';

declare module 'axios' {
  interface InternalAxiosRequestConfig {
    requestLoaderId?: string;
    _retry?: boolean;
  }
  interface AxiosRequestConfig {
    isAsyncSelect?: boolean;
  }
}
