import type { Column, RowData } from '@tanstack/react-table';

import { useMemo } from 'react';

import { FilterText } from './variants';
import FilterAsyncMultiSelect from './variants/filter-async-multi-select';
import FilterAsyncSelect from './variants/filter-async-select';
import FilterDateInput from './variants/filter-date-input';
import FilterMultiSelect from './variants/filter-multi-select';
import FilterNumber from './variants/filter-number';
import FilterSelect from './variants/filter-select';

interface TableFilterProps<TData extends RowData, TValue = unknown> {
  column: Column<TData, TValue>;
  disabled?: boolean;
}

export default function TableFilter<TData extends RowData, TValue = unknown>({
  column,
  disabled = false,
}: TableFilterProps<TData, TValue>) {
  const variant = column.columnDef.meta?.filter?.variant;

  const Filter = useMemo(() => {
    switch (variant) {
      case 'text': {
        return <FilterText column={column} disabled={disabled} />;
      }
      case 'number': {
        return <FilterNumber column={column} disabled={disabled} />;
      }

      case 'select': {
        return <FilterSelect column={column} disabled={disabled} />;
      }

      case 'date-input': {
        return <FilterDateInput column={column} disabled={disabled} />;
      }

      case 'async-select': {
        return <FilterAsyncSelect column={column} disabled={disabled} />;
      }

      case 'async-multi-select': {
        return <FilterAsyncMultiSelect column={column} disabled={disabled} />;
      }

      case 'multi-select': {
        return <FilterMultiSelect column={column} disabled={disabled} />;
      }

      //TODO: add more filter variants
      default: {
        throw new Error(`Filter variant ${variant} not supported`);
      }
    }
  }, [variant, column, disabled]);

  return Filter;
}
