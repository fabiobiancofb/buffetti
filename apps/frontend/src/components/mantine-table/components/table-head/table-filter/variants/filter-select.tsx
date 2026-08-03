import type { Column, RowData } from '@tanstack/react-table';

import { Select, type SelectProps } from '@mantine/core';

import type { ColumnFilterSelect } from '@/types/tanstack-table';

import { INPUT_STYLE } from '@/constants/input-style';

interface FilterSelectProps<TData extends RowData, TValue = unknown> {
  column: Column<TData, TValue>;
  disabled: boolean;
}

const toSelectValue = (value: unknown): SelectProps['value'] => {
  if (typeof value === 'boolean') return String(value);
  return (value ?? null) as SelectProps['value'];
};

const fromSelectValue = (value: string | null): unknown => {
  if (value === 'true') return true;
  if (value === 'false') return false;
  return value;
};

export default function FilterSelect<TData extends RowData, TValue = unknown>({
  column,
  disabled,
}: FilterSelectProps<TData, TValue>) {
  const filterValue = toSelectValue(column.getFilterValue());
  const { selectProps } = column.columnDef.meta!.filter as ColumnFilterSelect;
  const placeholder = `Filtra per ${column.columnDef.header as string}`;

  return (
    <Select
      {...selectProps}
      disabled={disabled}
      value={filterValue}
      clearable
      searchable
      placeholder={selectProps.placeholder ?? placeholder}
      styles={{
        ...INPUT_STYLE,
        ...selectProps.styles,
        input: {
          ...INPUT_STYLE.input,
          ...(typeof selectProps.styles === 'object' &&
          'input' in selectProps.styles
            ? selectProps.styles.input
            : {}),
        },
      }}
      onChange={(value) => {
        column.setFilterValue(fromSelectValue(value));
      }}
    />
  );
}
