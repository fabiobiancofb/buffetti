import type { MultiSelectProps } from '@mantine/core';
import type { Column, RowData } from '@tanstack/react-table';

import type { ApiQueryCall } from '@/types/api/api-call.type';
import type { ColumnFilterAsyncMultiSelect } from '@/types/tanstack-table';

import AsyncMultiSelect, {
  type AsyncMultiSelectProps,
} from '@/components/async-multi-select';
import { INPUT_STYLE } from '@/constants/input-style';

interface FiletrAsyncMultiSelectProps<TData extends RowData, TValue = unknown> {
  column: Column<TData, TValue>;
  disabled: boolean;
}

export default function FilterAsyncMultiSelect<
  TData extends RowData,
  TValue = unknown,
>({ column, disabled }: FiletrAsyncMultiSelectProps<TData, TValue>) {
  const filterValue =
    (column.getFilterValue() as MultiSelectProps['value']) ?? [];
  const { asyncMultiSelectProps } = column.columnDef.meta!
    .filter as ColumnFilterAsyncMultiSelect;
  const placeholder = `Filtra per ${column.columnDef.header as string}`;

  return (
    <AsyncMultiSelect
      {...(asyncMultiSelectProps as unknown as AsyncMultiSelectProps<
        ApiQueryCall,
        unknown
      >)}
      disabled={disabled}
      value={filterValue}
      clearable
      searchable
      placeholder={asyncMultiSelectProps.placeholder ?? placeholder}
      styles={{
        ...INPUT_STYLE,
        ...asyncMultiSelectProps.styles,
        input: {
          ...INPUT_STYLE.input,
          ...(typeof asyncMultiSelectProps.styles === 'object' &&
          asyncMultiSelectProps.styles !== undefined &&
          'input' in asyncMultiSelectProps.styles
            ? asyncMultiSelectProps.styles.input
            : {}),
        },
      }}
      onChange={(value) => {
        column.setFilterValue(value.length > 0 ? value : undefined);
      }}
    />
  );
}
