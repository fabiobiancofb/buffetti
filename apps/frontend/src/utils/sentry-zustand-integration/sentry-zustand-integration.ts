import type { StoreApi, UseBoundStore } from 'zustand';

import * as Sentry from '@sentry/react';

import normalizeData from './normalize-data';
export const zustandSentryIntegration = (
  stores: { name: string; store: UseBoundStore<StoreApi<unknown>> }[],
) => ({
  name: 'zustandIntegration',
  setupOnce: () => {
    const sentryCurrentScope = Sentry.getCurrentScope();
    const zustandContext: Record<string, unknown> = {};

    stores.forEach(({ name, store }) => {
      zustandContext[name] = normalizeData(
        store.getState() as Record<string, unknown>,
      );
      store.subscribe((state, prevState) => {
        if (JSON.stringify(prevState) !== JSON.stringify(state)) {
          zustandContext[name] = normalizeData(
            state as Record<string, unknown>,
          );
          sentryCurrentScope.setContext('zustand', zustandContext);
        }
      });
    });
  },
});
