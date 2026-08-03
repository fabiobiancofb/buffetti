import type { Column, RowData } from '@tanstack/react-table';

import { ActionIcon, NumberInput } from '@mantine/core';
import { IconX } from '@tabler/icons-react';
import { useEffect, useState } from 'react';

import type { ColumnFilterNumber } from '@/types/tanstack-table';

import { INPUT_STYLE } from '@/constants/input-style';
import useDebounceCallback from '@/hooks/use-debounce-callback';

interface FilterNumberProps<TData extends RowData, TValue = unknown> {
  column: Column<TData, TValue>;
  disabled: boolean;
}

export default function FilterNumber<TData extends RowData, TValue = unknown>({
  column,
  disabled,
}: FilterNumberProps<TData, TValue>) {
  const { numberInputProps } = column.columnDef.meta!
    .filter as ColumnFilterNumber;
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
    <NumberInput
      {...numberInputProps}
      disabled={disabled}
      placeholder={numberInputProps?.placeholder ?? placeholder}
      styles={{
        ...INPUT_STYLE,
        ...numberInputProps?.styles,
        input: {
          ...INPUT_STYLE.input,
          ...(typeof numberInputProps?.styles === 'object' &&
          numberInputProps.styles !== undefined &&
          'input' in numberInputProps.styles
            ? numberInputProps.styles.input
            : {}),
        },
      }}
      value={value === '' ? '' : Number(value)}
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
      onChange={(val) => {
        const newValue = val === '' ? '' : String(val);
        setValue(newValue);
        setFilterValue(newValue === '' ? undefined : Number(newValue));
      }}
    />
  );
}
