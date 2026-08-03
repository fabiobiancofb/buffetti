import type { Column, RowData } from '@tanstack/react-table';

import { DateInput, type DateValue } from '@mantine/dates';

import type { ColumnFilterDateInput } from '@/types/tanstack-table';

import { INPUT_STYLE } from '@/constants/input-style';

interface FilterDateInputProps<TData extends RowData, TValue = unknown> {
  column: Column<TData, TValue>;
  disabled: boolean;
}

export default function FilterDateInput<
  TData extends RowData,
  TValue = unknown,
>({ column, disabled }: FilterDateInputProps<TData, TValue>) {
  const { dateInputProps } = column.columnDef.meta!
    .filter as ColumnFilterDateInput;
  const filterValue = column.getFilterValue() as DateValue | null | undefined;
  const placeholder = `Filtra per ${column.columnDef.header as string}`;

  return (
    <DateInput
      {...dateInputProps}
      disabled={disabled}
      placeholder={dateInputProps?.placeholder ?? placeholder}
      valueFormat="DD/MM/YYYY"
      styles={{
        ...INPUT_STYLE,
        ...dateInputProps?.styles,
        input: {
          ...INPUT_STYLE.input,
          ...(typeof dateInputProps?.styles === 'object' &&
          dateInputProps.styles !== undefined &&
          'input' in dateInputProps.styles
            ? dateInputProps.styles.input
            : {}),
        },
      }}
      value={filterValue ?? null}
      clearable
      onChange={(value) => column.setFilterValue(value)}
    />
  );
}
