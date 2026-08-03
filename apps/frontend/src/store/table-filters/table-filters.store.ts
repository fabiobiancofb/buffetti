import { create } from 'zustand';

import type { TableFiltersStateType } from './table-filters.type';

// Preserve each MantineTable's filters by table key so they remain set when
// navigating between pages and returning during the same session.
export const useTableFiltersStore = create<TableFiltersStateType>((set) => ({
  filters: {},
  setFilters: (key, filters) =>
    set((state) => ({ filters: { ...state.filters, [key]: filters } })),
}));
