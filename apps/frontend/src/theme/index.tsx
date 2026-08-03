// Import styles of packages that you've installed.
// All packages except `@mantine/hooks` require styles imports
import { MantineProvider } from '@mantine/core';
import '@mantine/core/styles.css';
import { DatesProvider } from '@mantine/dates';
import '@mantine/dates/styles.css';
import '@mantine/notifications/styles.css';
import '@mantine/nprogress/styles.css';
import '@mantine/tiptap/styles.css';
import { memo, type PropsWithChildren } from 'react';
import { useTranslation } from 'react-i18next';

import { createAppTheme } from './theme';

function ThemeProvider({ children }: PropsWithChildren) {
  const { i18n } = useTranslation();
  const theme = createAppTheme();
  return (
    <MantineProvider defaultColorScheme="auto" theme={theme}>
      <DatesProvider settings={{ locale: i18n.language }}>
        {children}
      </DatesProvider>
    </MantineProvider>
  );
}
export default memo(ThemeProvider);
