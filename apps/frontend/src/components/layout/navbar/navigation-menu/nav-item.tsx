import { NavLink, Tooltip } from '@mantine/core';
import { Link as RouterLink } from 'react-router';

import type { NavigationMenuItemType } from '@/types/navigation-menu.type';

import PermissionGate from '@/router/guards/permission-gate';

interface NavItemProps {
  item: NavigationMenuItemType;
  collapsed: boolean;
  isActive: boolean;
  depth?: number;
}
const NavItem = ({ item, collapsed, isActive, depth = 0 }: NavItemProps) => {
  return (
    <PermissionGate
      permission={item.permission ?? []}
      enabled={item.permission != null}
    >
      <Tooltip
        label={item.title}
        position="right"
        withArrow
        arrowSize={4}
        arrowOffset={50}
        disabled={!collapsed}
      >
        <NavLink
          bdrs="xl"
          component={RouterLink}
          to={item.href}
          leftSection={
            item.icon ? (
              <item.icon
                stroke={2.5}
                size={18}
                color="light-dark(var(--mantine-color-primary-7}), var(--mantine-color-primary-5))"
              />
            ) : undefined
          }
          label={item.title}
          color="light-dark(var(--mantine-color-primary-1), var(--mantine-color-primary-10))"
          active={isActive}
          styles={{
            root: {
              padding: 5,
              paddingLeft: depth * 25 + 5,
            },
            label: {
              opacity: collapsed ? 0 : 1,
              transition: 'opacity 0s',
              paddingLeft: 10,
              fontWeight: isActive ? 'bold' : 'normal',
              color: 'var(--mantine-color-textTitle-0)',
            },
            section: {
              width: 25,
              marginInlineEnd: 0,
            },
          }}
        />
      </Tooltip>
    </PermissionGate>
  );
};

export default NavItem;
