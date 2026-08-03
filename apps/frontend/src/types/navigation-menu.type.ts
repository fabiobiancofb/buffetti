import type { Permission } from '@buffetti/types';
import type { TablerIcon } from '@tabler/icons-react';

export type NavigationMenuType =
  | NavigationMenuGroupType
  | NavigationMenuItemType;

export interface NavigationMenuGroupType {
  id: string;
  title: string;
  type: 'group';
  icon: TablerIcon;
  permission?: Permission | Permission[];
  children: (NavigationMenuItemType | NavigationMenuGroupType)[];
}

export interface NavigationMenuItemType {
  id: string;
  title: string;
  type: 'item';
  href: string;
  icon?: TablerIcon;
  permission?: Permission | Permission[];
}

export interface ActiveNavigationMenuItem {
  groupId?: string | string[];
  itemId: string;
}
