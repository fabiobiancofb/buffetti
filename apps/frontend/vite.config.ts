import react from '@vitejs/plugin-react';
import { expand } from 'dotenv-expand';
// oxlint-disable-next-line import/no-nodejs-modules
import { resolve } from 'path';
import { load } from 'slopenv';
import { defineConfig } from 'vite';
import oxlintPlugin from 'vite-plugin-oxlint';

const API_KEYS = ['VITE_API_URL', 'VITE_WS_URL', 'VITE_SENTRY_DSN'];

// https://vite.dev/config/
export default defineConfig(() => {
  const parsed = load() as Record<string, string>;
  const env = { ...(process.env as Record<string, string>), ...parsed };
  expand({ processEnv: env, parsed });

  const frontendEnv: Record<string, string> = {};
  for (const [key, value] of Object.entries(env)) {
    if (
      key.startsWith('VITE_') &&
      (env.NODE_ENV !== 'production' || !API_KEYS.includes(key))
    ) {
      frontendEnv[`import.meta.env.${key}`] = JSON.stringify(value);
    }
  }
  if (env.NODE_ENV === 'production') {
    for (const key of API_KEYS) {
      frontendEnv[`import.meta.env.${key}`] =
        // oxlint-disable-next-line require-unicode-regexp
        `$$SAFEMIND_${key.replace(/^VITE_/, '')}$$`;
    }
  }

  return {
    plugins: [
      oxlintPlugin({
        configFile: '.oxlintrc.json',
      }),
      react(),
    ],
    define: frontendEnv,
    build: {
      sourcemap: true,
    },
    resolve: {
      alias: {
        '@': resolve(__dirname, 'src'),
        '@assets': resolve(__dirname, 'src/assets'),
        '@components': resolve(__dirname, 'src/components'),
        '@config': resolve(__dirname, 'src/config'),
        '@constants': resolve(__dirname, 'src/constants'),
        '@contexts': resolve(__dirname, 'src/contexts'),
        '@features': resolve(__dirname, 'src/features'),
        '@hooks': resolve(__dirname, 'src/hooks'),
        '@pages': resolve(__dirname, 'src/pages'),
        '@routes': resolve(__dirname, 'src/routes'),
        '@store': resolve(__dirname, 'src/store'),
        '@theme': resolve(__dirname, 'src/theme'),
        '@types': resolve(__dirname, 'src/types'),
        '@utils': resolve(__dirname, 'src/utils'),
        '@buffetti/types': resolve(__dirname, '../../packages/types/src'),
      },
    },
  };
});
