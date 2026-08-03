import { AppShell, Container, ScrollArea } from '@mantine/core';
import { useDisclosure, useMediaQuery } from '@mantine/hooks';
import { Notifications } from '@mantine/notifications';
import { NavigationProgress } from '@mantine/nprogress';
import { type PropsWithChildren, memo, useEffect } from 'react';

import {
  DRAWER_COLLAPSED_WIDTH,
  DRAWER_TABLET_BREAKPOINT,
  DRAWER_WIDTH,
} from '@/config/layout';
import ModalsProvider from '@/config/modals';
import useDataSync from '@/hooks/use-data-sync';
import useInactivityDetector from '@/hooks/use-inactivity-detector';
import useRefetchOnFocus from '@/hooks/use-refetch-on-focus';

import Header from './header';
import NavBar from './navbar';

const Layout = ({ children }: PropsWithChildren) => {
  const [collapsed, { toggle: toggleCollapsed, open, close }] =
    useDisclosure(true);
  const isTablet = useMediaQuery(DRAWER_TABLET_BREAKPOINT);

  useEffect(() => {
    if (isTablet) {
      open();
    } else {
      close();
    }
  }, [isTablet, open, close]);

  useInactivityDetector();
  useDataSync();
  useRefetchOnFocus();

  return (
    <>
      <Notifications position="top-right" autoClose={5000} />
      <NavigationProgress />
      <ModalsProvider>
        <AppShell
          layout="alt"
          header={{
            height: 48,
            offset: true,
          }}
          navbar={{
            width: collapsed ? DRAWER_COLLAPSED_WIDTH : DRAWER_WIDTH,
            breakpoint: 0,
            collapsed: {
              mobile: true,
            },
          }}
          withBorder={false}
        >
          <AppShell.Header p="md" bg="transparent">
            <Header toggleCollapsed={toggleCollapsed} />
          </AppShell.Header>
          <AppShell.Navbar
            p="md"
            bg="bgDrawer"
            style={{
              borderTopRightRadius: 'var(--mantine-radius-xl)',
              borderBottomRightRadius: 'var(--mantine-radius-xl)',
            }}
          >
            <NavBar collapsed={collapsed} />
          </AppShell.Navbar>
          <AppShell.Main bg="transparent">
            <ScrollArea
              h="calc(100dvh - var(--app-shell-header-height))"
              p="md"
              type="scroll"
              mt="md"
              style={{ overscrollBehavior: 'none' }}
            >
              <Container size="xl">{children}</Container>
            </ScrollArea>
          </AppShell.Main>
        </AppShell>
      </ModalsProvider>
    </>
  );
};

export default memo(Layout);
