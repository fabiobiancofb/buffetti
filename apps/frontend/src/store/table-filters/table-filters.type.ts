import type { ColumnFiltersState } from '@tanstack/react-table';

export interface TableFiltersStateType {
  filters: Record<string, ColumnFiltersState>;
  setFilters: (key: string, filters: ColumnFiltersState) => void;
}
