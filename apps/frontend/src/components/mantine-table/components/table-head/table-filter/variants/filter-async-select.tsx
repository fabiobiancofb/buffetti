import type { Column, RowData } from '@tanstack/react-table';

import { type SelectProps } from '@mantine/core';

import type { ApiQueryCall } from '@/types/api/api-call.type';
import type { ColumnFilterAsyncSelect } from '@/types/tanstack-table';

import AsyncSelect, { type AsyncSelectProps } from '@/components/async-select';
import { INPUT_STYLE } from '@/constants/input-style';

interface FilterAsyncSelectProps<TData extends RowData, TValue = unknown> {
  column: Column<TData, TValue>;
  disabled: boolean;
}

export default function FilterAsyncSelect<
  TData extends RowData,
  TValue = unknown,
>({ column, disabled }: FilterAsyncSelectProps<TData, TValue>) {
  const filterValue = (column.getFilterValue() ?? null) as SelectProps['value'];
  const { asyncSelectProps } = column.columnDef.meta!
    .filter as ColumnFilterAsyncSelect;
  const placeholder = `Filtra per ${column.columnDef.header as string}`;
  return (
    <AsyncSelect
      {...(asyncSelectProps as unknown as AsyncSelectProps<
        ApiQueryCall,
        unknown
      >)}
      disabled={disabled}
      value={filterValue}
      clearable
      searchable
      placeholder={asyncSelectProps.placeholder ?? placeholder}
      styles={{
        ...INPUT_STYLE,
        ...asyncSelectProps.styles,
        input: {
          ...INPUT_STYLE.input,
          ...(typeof asyncSelectProps.styles === 'object' &&
          asyncSelectProps.styles !== undefined &&
          'input' in asyncSelectProps.styles
            ? asyncSelectProps.styles.input
            : {}),
        },
      }}
      onChange={(value) => {
        column.setFilterValue(value);
      }}
    />
  );
}
