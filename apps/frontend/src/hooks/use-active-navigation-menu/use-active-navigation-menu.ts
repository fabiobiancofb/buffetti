import { useMemo } from 'react';
import { useLocation, useParams } from 'react-router';

import type {
  ActiveNavigationMenuItem,
  NavigationMenuType,
} from '@/types/navigation-menu.type';

import { NAVIGATION_MENU } from '@/config/navigation-menu';

export const useActiveNavigationMenu = () => {
  const location = useLocation();
  const params = useParams();

  const pathname = useMemo(() => {
    let result = location.pathname;
    Object.keys(params).forEach((param) => {
      result = result.replace(`/${encodeURI(params[param]!)}`, `/:${param}`);
    });

    // Remove the trailing slash if present
    if (result.endsWith('/')) {
      result = result.slice(0, -1);
    }

    return result;
  }, [params, location.pathname]);

  const activeMenuItem = useMemo<ActiveNavigationMenuItem>(() => {
    const result: ActiveNavigationMenuItem = {
      itemId: '',
      groupId: undefined,
    };
    const isPathnameActive = (href: string, pathname: string) => {
      const hrefValue = href.replace(/\/$/, '');
      const activePathnameValue = pathname.replace(/\/$/, '');
      return (
        hrefValue === activePathnameValue ||
        (activePathnameValue.startsWith(hrefValue) && hrefValue !== '')
      );
    };
    const checkItems = (
      items: NavigationMenuType[],
      parentGroupIds: string[],
    ): boolean => {
      for (const item of items) {
        if (item.type === 'item') {
          if (isPathnameActive(item.href, pathname)) {
            const [singleGroupId] = parentGroupIds;
            result.itemId = item.id;
            if (parentGroupIds.length === 1) result.groupId = singleGroupId;
            else if (parentGroupIds.length > 1) result.groupId = parentGroupIds;
            return true;
          }
        } else if (checkItems(item.children, [...parentGroupIds, item.id])) {
          return true;
        }
      }

      return false;
    };

    checkItems(NAVIGATION_MENU, []);

    return result;
  }, [pathname]);

  return activeMenuItem;
};
