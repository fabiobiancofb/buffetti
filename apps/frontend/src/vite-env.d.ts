/// <reference types="vite/client" />
interface ImportMeta {
  readonly env: ImportMetaEnv;
}

export interface ImportMetaEnv {
  readonly VITE_APP_ENVIRONMENT:
    | 'development'
    | 'test'
    | 'production'
    | 'local';
  readonly VITE_LAST_UPDATE: string;
  readonly VITE_ENABLE_MSW: 'true' | 'false' | undefined;

  // API
  readonly VITE_API_URL: string;
  readonly VITE_API_VERSION: string;

  // WS
  readonly VITE_WS_URL: string;

  // Sentry
  readonly VITE_SENTRY_DSN?: string;

  // Test runner flags
  readonly TEST?: 'true' | 'false';

  // More env variables...
}
