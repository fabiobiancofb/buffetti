import { create } from 'zustand';

import type { PageStateType } from './breadcrumb.type';

export const useBreadcrumbStore = create<PageStateType>((set) => ({
  titles: [],
  setTitle: (titles) => set({ titles }),
}));
