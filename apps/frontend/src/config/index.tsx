import { queryClient } from '@config/react-query.ts';
import { QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import ThemeProvider from '@theme/index';
import { memo, type PropsWithChildren } from 'react';

import SmallScreenBlocker from '@/components/small-screen-blocker';
import { PublicSystemSettingsProvider } from '@/contexts/public-settings';
import SocketProvider from '@/contexts/socket/socket-provider';

import './dayjs';
import './i18n';
import { ZodTranslation } from './zod-translations';

const ConfigProvider = ({ children }: PropsWithChildren) => (
  <QueryClientProvider client={queryClient}>
    <PublicSystemSettingsProvider>
      <ThemeProvider>
        <ZodTranslation>
          <SocketProvider>
            <ReactQueryDevtools
              initialIsOpen={false}
              buttonPosition="bottom-left"
            />
            <SmallScreenBlocker />
            {children}
          </SocketProvider>
        </ZodTranslation>
      </ThemeProvider>
    </PublicSystemSettingsProvider>
  </QueryClientProvider>
);

export default memo(ConfigProvider);
