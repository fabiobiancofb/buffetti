import { useEffect } from 'react';
import { useLocation } from 'react-router';

import type { PageTitle } from '@/store/breadcrumb/breadcrumb.type';

import { useBreadcrumbStore } from '@/store/breadcrumb/breadcrumb.store';

export const useBreadcrumb = (
  titles: PageTitle[],
  activePath?: string,
): void => {
  const location = useLocation();
  const setTitle = useBreadcrumbStore((state) => state.setTitle);

  useEffect(() => {
    if (activePath != null && activePath !== location.pathname) return;
    setTitle(titles);
  }, [titles, location.pathname, activePath, setTitle]);
};
