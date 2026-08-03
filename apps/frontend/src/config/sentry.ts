import * as Sentry from '@sentry/react';
import { useEffect } from 'react';
import {
  createBrowserRouter,
  createRoutesFromChildren,
  matchRoutes,
  useLocation,
  useNavigationType,
} from 'react-router';

import { version } from '@/../package.json';
import { env } from '@/config/env.ts';
import zustandSentryIntegration from '@/utils/sentry-zustand-integration';

Sentry.init({
  dsn: env.VITE_SENTRY_DSN,
  environment: env.VITE_APP_ENVIRONMENT,
  release: version.split('.').slice(0, 2).join('.'),
  enabled:
    !env.DEV &&
    !env.TEST &&
    env.VITE_APP_ENVIRONMENT !== 'local' &&
    Boolean(env.VITE_SENTRY_DSN),
  // Tracing configuration
  tracesSampleRate: 1,
  // Sample 10% of sessions
  replaysSessionSampleRate: 0.1,
  // Capture 100% of sessions with errors
  replaysOnErrorSampleRate: 1,
  normalizeDepth: 10,
  ignoreErrors: [
    // Ignore all Axios errors
    'AxiosError',
    'Network Error',
    'Request failed with status code',
    /^axios/,
    /^cancel/i,
    /network error/i,
  ],
  integrations: [
    Sentry.reactRouterV7BrowserTracingIntegration({
      createRoutesFromChildren,
      matchRoutes,
      useEffect,
      useLocation,
      useNavigationType,
    }),
    Sentry.browserTracingIntegration(),
    Sentry.replayIntegration({
      // Session Replay configuration
      blockAllMedia: false,
      maskAllText: false,
    }),
    // Capture errors from the browser console
    Sentry.captureConsoleIntegration({
      levels: ['error', 'warn'],
    }),
    Sentry.httpClientIntegration(),
    // Attaches Zustand store snapshots to every Sentry event/error,
    // Providing full state context at the time of the crash for easier debugging.
    zustandSentryIntegration([]),
  ],
});

export const sentryCreateBrowserRouter =
  Sentry.wrapCreateBrowserRouterV7(createBrowserRouter);
