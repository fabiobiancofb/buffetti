import { Box, Container, Divider, Flex } from '@mantine/core';
import { useEffect, useRef, type PropsWithChildren } from 'react';

interface FooterPageProps extends PropsWithChildren {
  footerLeft?: React.ReactNode;
  footerRight?: React.ReactNode;
  contained?: boolean;
}
function FooterPage({
  children,
  footerLeft,
  footerRight,
  contained = false,
}: FooterPageProps) {
  const footerHeightRef = useRef<number>(null);

  useEffect(() => {
    if (contained) return;

    if (footerHeightRef.current != null) {
      document.documentElement.style.setProperty(
        '--footer-page-height',
        `${footerHeightRef.current}px`,
      );
    }

    return () => {
      document.documentElement.style.removeProperty('--footer-page-height');
    };
  }, [contained]);

  return (
    <>
      <Box
        style={{
          paddingBottom: contained ? undefined : 'var(--footer-page-height)',
        }}
      >
        {children}
      </Box>
      <Box
        pos={contained ? 'sticky' : 'fixed'}
        bottom={0}
        right={contained ? undefined : 0}
        w={contained ? '100%' : 'calc(100% - var(--app-shell-navbar-width))'}
        bg="bgDefault"
        pb="md"
        ref={
          contained
            ? undefined
            : (node) => {
                if (!footerHeightRef.current && node != null) {
                  footerHeightRef.current = node.getBoundingClientRect().height;
                }
              }
        }
      >
        <Container px="md" size="xxl" mx="none" fluid={contained}>
          <Divider my="md" />
          <Flex justify="space-between" align="center">
            <div>{footerLeft}</div>
            <div>{footerRight}</div>
          </Flex>
        </Container>
      </Box>
    </>
  );
}

export default FooterPage;
