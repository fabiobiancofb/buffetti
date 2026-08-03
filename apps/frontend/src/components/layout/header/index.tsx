import {
  ActionIcon,
  Anchor,
  Breadcrumbs,
  Container,
  Text,
} from '@mantine/core';
import { IconMenu } from '@tabler/icons-react';
import { memo } from 'react';
import { Link as RouterLink } from 'react-router';

import { useBreadcrumbStore } from '@/store/breadcrumb/breadcrumb.store';

import classes from './header.module.css';

interface HeaderProps {
  toggleCollapsed: () => void;
}

// oxlint-disable-next-line func-style
function Header({ toggleCollapsed }: HeaderProps) {
  const titles = useBreadcrumbStore((state) => state.titles);

  return (
    <Container size="xxl" mx="none" bdrs="xl" p="sm" bg="bgDrawer">
      <div className={classes.header}>
        <div className={classes.headerLeft}>
          <ActionIcon
            onClick={toggleCollapsed}
            variant="subtle"
            aria-label="Apri/chiudi menu"
          >
            <IconMenu size={20} />
          </ActionIcon>
          <Breadcrumbs separator=">" separatorMargin="md">
            {titles.map((t, i, a) =>
              t.href == null ? (
                <Text
                  key={t.title}
                  c="textTitle"
                  fz="md"
                  fw={i === a.length - 1 && a.length > 1 ? 400 : 600}
                >
                  {t.title}
                </Text>
              ) : (
                <Anchor
                  to={t.href}
                  component={RouterLink}
                  c="textTitle"
                  key={t.title}
                  variant="text"
                  fz="md"
                  fw={i === a.length - 1 && a.length > 1 ? 400 : 600}
                >
                  {t.title}
                </Anchor>
              ),
            )}
          </Breadcrumbs>
        </div>
      </div>
    </Container>
  );
}

export default memo(Header);
