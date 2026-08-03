import { env } from '@config/env.ts';
import '@config/sentry.ts';
import '@fontsource-variable/inter/opsz.css';
import '@fontsource-variable/inter/wght-italic.css';
import '@fontsource-variable/inter/wght.css';
import '@mantine/charts/styles.css';
import '@mantine/dropzone/styles.css';
import { ErrorBoundary } from '@sentry/react';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import App from './app';
import './theme/style.css';
import ErrorPage from './pages/error';

if (import.meta.env.DEV) {
  const originalWarn = console.warn;
  console.warn = (...args: unknown[]) => {
    if (
      typeof args[0] === 'string' &&
      args[0].includes('of chart should be greater than 0')
    ) {
      return;
    }
    originalWarn(...args);
  };
}

// oxlint-disable-next-line func-style
async function enableMocking() {
  if (!env.VITE_ENABLE_MSW) {
    return;
  }

  const { browser } = await import('@/mocks/browser.ts');

  // `worker.start()` returns a Promise that resolves
  // Once the Service Worker is up and ready to intercept requests.
  return browser.start({
    onUnhandledRequest: 'bypass',
  });
}
// oxlint-disable-next-line typescript/no-floating-promises
(async () => {
  try {
    await enableMocking();
    createRoot(document.querySelector('#root')!).render(
      <StrictMode>
        <ErrorBoundary fallback={ErrorPage}>
          <App />
        </ErrorBoundary>
      </StrictMode>,
    );
  } catch (error) {
    console.error(error);
  }
})();
