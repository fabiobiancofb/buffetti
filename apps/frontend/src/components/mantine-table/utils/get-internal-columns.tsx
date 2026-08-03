import type { ColumnDef, RowData } from '@tanstack/react-table';

import { ActionIcon, Checkbox, Flex, Menu } from '@mantine/core';
import { IconDotsVertical } from '@tabler/icons-react';

import type { MantineTableActions } from '../mantine-table.props';

import {
  TABLE_ACTIONS_COLUMN,
  TABLE_ROW_SELECTION_COLUMN,
} from '../constants/internal-columns';

const getInternalColumns = <TData extends RowData, TValue = unknown>(
  columns: ColumnDef<TData, TValue>[],
  options: {
    enableRowSelection: boolean;
    actions?: MantineTableActions<TData>;
  },
): ColumnDef<TData, TValue>[] => [
  ...((options?.enableRowSelection ?? false)
    ? ([
        {
          id: TABLE_ROW_SELECTION_COLUMN,
          enableSorting: false,
          enableColumnFilter: false,
          enablePinning: false,
          enableResizing: false,
          enableHiding: false,
          size: 40,
          header: ({ table }) => (
            <Flex w="100%" h="100%" align="flex-end" justify="flex-start">
              <Checkbox
                disabled={table.options.meta?.isLoading ?? false}
                checked={table.getIsAllRowsSelected()}
                onChange={table.getToggleAllRowsSelectedHandler()}
                aria-label="Seleziona tutte le righe"
              />
            </Flex>
          ),
          cell: ({ row }) => (
            <Flex w="100%" h="100%" align="center" justify="flex-start">
              <Checkbox
                checked={row.getIsSelected()}
                onChange={row.getToggleSelectedHandler()}
                disabled={!row.getCanSelect()}
                aria-label="Seleziona riga"
              />
            </Flex>
          ),
        },
      ] satisfies ColumnDef<TData, TValue>[])
    : []),
  ...columns,
  ...(options?.actions != null
    ? ([
        {
          id: TABLE_ACTIONS_COLUMN,
          header: 'Azioni',
          enableSorting: false,
          enableColumnFilter: false,
          enablePinning: false,
          size: 90,
          cell: ({ row }) => (
            <Flex w="100%" justify="center">
              <Menu trigger="click">
                <Menu.Target>
                  <ActionIcon variant="subtle" aria-label="Azioni riga">
                    <IconDotsVertical size={16} />
                  </ActionIcon>
                </Menu.Target>

                <Menu.Dropdown miw={100}>{options.actions!(row)}</Menu.Dropdown>
              </Menu>
            </Flex>
          ),
        },
      ] satisfies ColumnDef<TData, TValue>[])
    : []),
];

export default getInternalColumns;
