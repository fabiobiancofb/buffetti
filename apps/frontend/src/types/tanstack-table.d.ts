import type {
  MultiSelectProps,
  NumberInputProps,
  SelectProps,
} from '@mantine/core';
import type { DateInputProps } from '@mantine/dates';
import type { Row, RowData } from '@tanstack/react-table';

import type { AsyncMultiSelectProps } from '@/components/async-multi-select';
import type { AsyncSelectProps } from '@/components/async-select';
import '@tanstack/react-table';

export interface ColumnFilterText {
  variant: 'text';
  textInputProps?: Omit<TextInputProps, 'value' | 'onChange'>;
}

export interface ColumnFilterNumber {
  variant: 'number';
  numberInputProps?: Omit<NumberInputProps, 'value' | 'onChange'>;
}

export interface ColumnFilterSelect {
  variant: 'select';
  selectProps: Omit<SelectProps, 'value' | 'onChange'>;
}

export interface ColumnFilterDateInput {
  variant: 'date-input';
  dateInputProps?: Omit<DateInputProps, 'value' | 'onChange'>;
}

export interface ColumnFilterMultiSelect {
  variant: 'multi-select';
  multiSelectProps: Omit<MultiSelectProps, 'value' | 'onChange'>;
}

export interface ColumnFilterAsyncSelect {
  variant: 'async-select';
  asyncSelectProps: Omit<AsyncSelectProps, 'value' | 'onChange'>;
}

export interface ColumnFilterAsyncMultiSelect {
  variant: 'async-multi-select';
  asyncMultiSelectProps: Omit<AsyncMultiSelectProps, 'value' | 'onChange'>;
}

//TODO: add more filter variants
declare module '@tanstack/react-table' {
  //allows us to define custom properties for our columns
  type FilterVariantMeta<TData extends RowData, TValue> =
    | ColumnFilterText
    | ColumnFilterSelect
    | ColumnFilterDateInput
    | ColumnFilterMultiSelect
    | ColumnFilterAsyncSelect
    | ColumnFilterAsyncMultiSelect
    | ColumnFilterNumber;

  interface ColumnMeta<TData extends RowData, TValue> {
    // `queryName` overrides the filter key sent to the API when it differs
    // from the column id (which is also used as sort key). A function maps
    // the filter value onto multiple query keys (e.g. exact value -> From/To).
    filter?: FilterVariantMeta<TData, TValue> & {
      queryName?: string | ((value: unknown) => Record<string, unknown>);
    };
    href?: string | ((row: Row<TData>) => string | undefined);
  }

  interface ColumnSizingColumnDef {
    grow?: boolean;
    /**
     * Enables or disables column resizing for the column.
     * @link [API Docs](https://tanstack.com/table/v8/docs/api/features/column-sizing#enableresizing)
     * @link [Guide](https://tanstack.com/table/v8/docs/guide/column-sizing)
     */
    enableResizing?: boolean;
    /**
     * The maximum allowed size for the column
     * @link [API Docs](https://tanstack.com/table/v8/docs/api/features/column-sizing#maxsize)
     * @link [Guide](https://tanstack.com/table/v8/docs/guide/column-sizing)
     */
    maxSize?: number;
    /**
     * The minimum allowed size for the column
     * @link [API Docs](https://tanstack.com/table/v8/docs/api/features/column-sizing#minsize)
     * @link [Guide](https://tanstack.com/table/v8/docs/guide/column-sizing)
     */
    minSize?: number;
    /**
     * The desired size for the column
     * @link [API Docs](https://tanstack.com/table/v8/docs/api/features/column-sizing#size)
     * @link [Guide](https://tanstack.com/table/v8/docs/guide/column-sizing)
     */
    size?: number;
  }

  interface TableMeta<TData extends RowData> {
    isLoading?: boolean;
    isFullScreen?: boolean;
    isFetching?: boolean;
    isFetchingNextPage?: boolean;
    hasNextPage?: boolean;
    isDebouncedLoading: boolean;
  }
}
