import { ScrollArea } from '@mantine/core';
import { memo } from 'react';

import { NAVIGATION_MENU } from '@/config/navigation-menu';
import useActiveNavigationMenu from '@/hooks/use-active-navigation-menu';

import NavGroup from './nav-group';
import NavItem from './nav-item';

interface NavigationMenuProps {
  collapsed: boolean;
}
function NavigationMenu({ collapsed }: NavigationMenuProps) {
  const activeMenuItem = useActiveNavigationMenu();
  return (
    <ScrollArea h="100%">
      {NAVIGATION_MENU.map((menuItem) =>
        menuItem.type === 'group' ? (
          <NavGroup
            key={menuItem.id}
            group={menuItem}
            collapsed={collapsed}
            activeMenuItem={activeMenuItem}
          />
        ) : (
          <NavItem
            key={menuItem.id}
            item={menuItem}
            collapsed={collapsed}
            isActive={activeMenuItem.itemId === menuItem.id}
          />
        ),
      )}
    </ScrollArea>
  );
}

export default memo(NavigationMenu);
