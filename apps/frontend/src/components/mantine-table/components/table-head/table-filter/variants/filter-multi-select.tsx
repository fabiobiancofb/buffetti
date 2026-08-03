import type { Column, RowData } from '@tanstack/react-table';

import { MultiSelect } from '@mantine/core';

import type { ColumnFilterMultiSelect } from '@/types/tanstack-table';

import { INPUT_STYLE } from '@/constants/input-style';

interface FilterMultiSelectProps<TData extends RowData, TValue = unknown> {
  column: Column<TData, TValue>;
  disabled: boolean;
}

export default function FilterMultiSelect<
  TData extends RowData,
  TValue = unknown,
>({ column, disabled }: FilterMultiSelectProps<TData, TValue>) {
  const rawFilterValue = column.getFilterValue();
  const { multiSelectProps } = column.columnDef.meta!
    .filter as ColumnFilterMultiSelect;

  const filterValue = Array.isArray(rawFilterValue) ? rawFilterValue : [];
  const placeholder = `Filtra per ${column.columnDef.header as string}`;

  return (
    <MultiSelect
      {...multiSelectProps}
      disabled={disabled}
      value={filterValue}
      clearable
      searchable
      placeholder={multiSelectProps.placeholder ?? placeholder}
      maxValues={3}
      hidePickedOptions
      styles={{
        ...INPUT_STYLE,
        ...multiSelectProps.styles,
        input: {
          ...INPUT_STYLE.input,
          maxHeight: '36px',
          overflow: 'hidden',
          flexWrap: 'nowrap',
          ...(typeof multiSelectProps.styles === 'object' &&
          multiSelectProps.styles !== undefined &&
          'input' in multiSelectProps.styles
            ? multiSelectProps.styles.input
            : {}),
        },
        pillsList: {
          flexWrap: 'nowrap',
          overflowX: 'auto',
          scrollbarWidth: 'none',
          msOverflowStyle: 'none',
          '&::-webkit-scrollbar': { display: 'none' },
          ...(typeof multiSelectProps.styles === 'object' &&
          multiSelectProps.styles !== undefined &&
          'pillsList' in multiSelectProps.styles
            ? multiSelectProps.styles.pillsList
            : {}),
        },
      }}
      onChange={(value) => {
        if (value.includes('') || value.length === 0) {
          column.setFilterValue(undefined);
        } else {
          column.setFilterValue(value);
        }
      }}
    />
  );
}
