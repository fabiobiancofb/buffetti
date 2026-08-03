import type { Column, RowData } from '@tanstack/react-table';

import { ActionIcon, TextInput } from '@mantine/core';
import { IconX } from '@tabler/icons-react';
import { useEffect, useState } from 'react';

import type { ColumnFilterText } from '@/types/tanstack-table';

import { INPUT_STYLE } from '@/constants/input-style';
import useDebounceCallback from '@/hooks/use-debounce-callback';

interface FilterTextProps<TData extends RowData, TValue = unknown> {
  column: Column<TData, TValue>;
  disabled: boolean;
}

export default function FilterText<TData extends RowData, TValue = unknown>({
  column,
  disabled,
}: FilterTextProps<TData, TValue>) {
  const { textInputProps } = column.columnDef.meta!.filter as ColumnFilterText;
  const filterValue = column.getFilterValue() as string;
  const [value, setValue] = useState<string>(filterValue ?? '');
  const placeholder = `Filtra per ${column.columnDef.header as string}`;

  const setFilterValue = useDebounceCallback<typeof column.setFilterValue>(
    column.setFilterValue,
    [column],
    500,
  );

  useEffect(() => {
    if (filterValue !== value) {
      setValue(filterValue ?? '');
    }
    // oxlint-disable-next-line eslint-plugin-react-hooks/exhaustive-deps
  }, [filterValue]);

  return (
    <TextInput
      {...textInputProps}
      disabled={disabled}
      placeholder={textInputProps?.placeholder ?? placeholder}
      styles={{
        ...INPUT_STYLE,
        ...textInputProps?.styles,
        input: {
          ...INPUT_STYLE.input,
          ...(typeof textInputProps?.styles === 'object' &&
          textInputProps.styles !== undefined &&
          'input' in textInputProps.styles
            ? textInputProps.styles.input
            : {}),
        },
      }}
      value={value ?? ''}
      rightSection={
        (filterValue ?? '') !== '' && (
          <ActionIcon
            variant="transparent"
            size="xs"
            onClick={() => {
              setValue('');
              column.setFilterValue(undefined);
            }}
          >
            <IconX size={16} />
          </ActionIcon>
        )
      }
      onChange={(e) => {
        const newValue = e.target.value;
        setValue(newValue);
        setFilterValue(newValue === '' ? undefined : newValue);
      }}
    />
  );
}
