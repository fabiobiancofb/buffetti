import { NavLink, Popover } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { memo, useCallback, useRef } from 'react';

import type {
  ActiveNavigationMenuItem,
  NavigationMenuGroupType,
} from '@/types/navigation-menu.type';

import NavGroup from './nav-group';
import NavItem from './nav-item';

interface NavPopoverProps {
  group: NavigationMenuGroupType;
  activeMenuItem: ActiveNavigationMenuItem;
}

const NavPopover = ({ group, activeMenuItem }: NavPopoverProps) => {
  const [opened, { close, open }] = useDisclosure(false);
  const timeoutCloseRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleLeave = useCallback(() => {
    timeoutCloseRef.current = setTimeout(close, 100);
  }, [close]);
  const handleEnter = useCallback(() => {
    if (timeoutCloseRef.current) {
      clearTimeout(timeoutCloseRef.current);
    }
    open();
  }, [open]);

  return (
    <Popover position="right" withArrow opened={opened}>
      <Popover.Target>
        <NavLink
          leftSection={
            <group.icon
              stroke={2.5}
              size={18}
              color="light-dark(var(--mantine-color-primary-7), var(--mantine-color-primary-5))"
            />
          }
          onMouseEnter={handleEnter}
          onMouseLeave={handleLeave}
          active={
            typeof activeMenuItem.groupId === 'string'
              ? activeMenuItem.groupId === group.id
              : activeMenuItem.groupId?.includes(group.id)
          }
          styles={{
            root: {
              padding: 5,
            },
            label: {
              paddingLeft: 10,
              opacity: 0,
            },
            section: {
              width: 25,
              marginInlineEnd: 0,
            },
          }}
        />
      </Popover.Target>
      <Popover.Dropdown
        p={0}
        onMouseEnter={handleEnter}
        onMouseLeave={handleLeave}
      >
        {group.children.map((child) =>
          child.type === 'item' ? (
            <NavItem
              key={child.id}
              item={child}
              collapsed={false}
              isActive={activeMenuItem.itemId === child.id}
              depth={0}
            />
          ) : (
            <NavGroup
              key={child.id}
              group={child}
              collapsed={false}
              activeMenuItem={activeMenuItem}
              depth={0}
            />
          ),
        )}
      </Popover.Dropdown>
    </Popover>
  );
};

export default memo(NavPopover);
