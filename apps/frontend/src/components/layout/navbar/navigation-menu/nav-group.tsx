import { NavLink } from '@mantine/core';

import type {
  ActiveNavigationMenuItem,
  NavigationMenuGroupType,
} from '@/types/navigation-menu.type';

import PermissionGate from '@/router/guards/permission-gate';

import NavItem from './nav-item';
import NavPopover from './nav-popover';

interface NavGroupProps {
  group: NavigationMenuGroupType;
  collapsed: boolean;
  activeMenuItem: ActiveNavigationMenuItem;

  depth?: number;
}
const NavGroup = ({
  group,
  collapsed,
  activeMenuItem,
  depth = 0,
}: NavGroupProps) => {
  if (collapsed) {
    return (
      <PermissionGate
        permission={group.permission ?? []}
        enabled={group.permission != null}
      >
        <NavPopover group={group} activeMenuItem={activeMenuItem} />
      </PermissionGate>
    );
  }
  const isActive =
    typeof activeMenuItem.groupId === 'string'
      ? activeMenuItem.groupId === group.id
      : activeMenuItem.groupId?.includes(group.id);

  return (
    <PermissionGate
      permission={group.permission ?? []}
      enabled={group.permission != null}
    >
      <NavLink
        bdrs={isActive ? 'xl' : 'xs'}
        label={group.title}
        color="light-dark(var(--mantine-color-primary-1), var(--mantine-color-primary-10))"
        leftSection={
          <group.icon
            stroke={2.5}
            size={18}
            color="light-dark(var(--mantine-color-primary-7}), var(--mantine-color-primary-5))"
          />
        }
        //active={isActive}
        defaultOpened={isActive}
        childrenOffset={0}
        styles={{
          root: {
            padding: 5,
            paddingLeft: depth * 25 + 5,
          },
          label: {
            paddingLeft: 10,
            color: 'var(--mantine-color-textTitle-0)',
          },
          section: {
            width: 25,
            marginInlineEnd: 0,
          },
        }}
      >
        {group.children.map((child) =>
          child.type === 'item' ? (
            <NavItem
              key={child.id}
              item={child}
              collapsed={collapsed}
              isActive={activeMenuItem.itemId === child.id}
              depth={depth + 1}
            />
          ) : (
            <NavGroup
              key={child.id}
              group={child}
              collapsed={collapsed}
              activeMenuItem={activeMenuItem}
              depth={depth + 1}
            />
          ),
        )}
      </NavLink>
    </PermissionGate>
  );
};

export default NavGroup;
