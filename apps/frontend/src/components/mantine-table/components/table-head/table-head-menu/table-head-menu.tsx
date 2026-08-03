import { ActionIcon, Menu } from '@mantine/core';
import {
  IconChevronDown,
  IconChevronUp,
  IconDotsVertical,
  IconEye,
  IconEyeOff,
  IconFilter,
  IconPinnedFilled,
  IconPinnedOff,
  IconSelector,
} from '@tabler/icons-react';
import {
  flexRender,
  type Header,
  type RowData,
  type Table as TableType,
} from '@tanstack/react-table';

interface TableHeadMenuProps<TData extends RowData, TValue = unknown> {
  header: Header<TData, TValue>;
  table: TableType<TData>;
  disabled?: boolean;
}
export default function TableHeadMenu<TData extends RowData, TValue = unknown>({
  header,
  table,
  disabled = false,
}: TableHeadMenuProps<TData, TValue>) {
  const isSorted = header.column.getIsSorted();
  const canSort = header.column.getCanSort();

  const canFilter = header.column.getCanFilter();
  const isFiltered = header.column.getIsFiltered();

  const canPin = header.column.getCanPin();
  const isPinned = header.column.getIsPinned();
  const canHide = header.column.getCanHide();
  const isAllColumnsVisible = table.getIsAllColumnsVisible();

  return (
    <Menu width={300} shadow="xs" position="bottom-start">
      <Menu.Target>
        <ActionIcon
          variant="subtle"
          onClick={(e) => e.stopPropagation()}
          disabled={disabled}
          aria-label="Opzioni colonna"
        >
          <IconDotsVertical size={16} />
        </ActionIcon>
      </Menu.Target>

      <Menu.Dropdown onClick={(e) => e.stopPropagation()}>
        <Menu.Label>
          Azioni colonna{' '}
          {flexRender(header.column.columnDef.header, header.getContext())}
        </Menu.Label>
        <Menu.Item
          leftSection={<IconSelector size={16} />}
          disabled={isSorted === false || !canSort}
          onClick={() => header.column.clearSorting()}
        >
          Cancella ordinamento
        </Menu.Item>
        <Menu.Item
          leftSection={<IconChevronUp size={16} />}
          onClick={() => header.column.toggleSorting(false)}
          disabled={isSorted === 'asc' || !canSort}
        >
          Ordina in modo ascendente
        </Menu.Item>
        <Menu.Item
          leftSection={<IconChevronDown size={16} />}
          onClick={() => header.column.toggleSorting(true)}
          disabled={isSorted === 'desc' || !canSort}
        >
          Ordina in modo discendente
        </Menu.Item>

        <Menu.Divider />
        <Menu.Item
          leftSection={<IconFilter size={16} />}
          disabled={!canFilter || !isFiltered}
          onClick={() => header.column.setFilterValue(undefined)}
        >
          Rimuovi filtro
        </Menu.Item>

        <Menu.Divider />
        <Menu.Item
          leftSection={
            <IconPinnedFilled
              size={16}
              style={{
                transform: 'rotate(90deg)',
              }}
            />
          }
          disabled={!canPin || isPinned === 'left'}
          onClick={() => header.column.pin('left')}
        >
          Blocca a sinistra
        </Menu.Item>
        <Menu.Item
          leftSection={
            <IconPinnedFilled
              size={16}
              style={{
                transform: 'rotate(-90deg)',
              }}
            />
          }
          disabled={!canPin || isPinned === 'right'}
          onClick={() => header.column.pin('right')}
        >
          Blocca a destra
        </Menu.Item>
        <Menu.Item
          leftSection={<IconPinnedOff size={16} />}
          disabled={!canPin || isPinned === false}
          onClick={() => header.column.pin(false)}
        >
          Sblocca
        </Menu.Item>
        <Menu.Divider />
        <Menu.Item
          leftSection={<IconEyeOff size={16} />}
          disabled={!canHide}
          onClick={() => header.column.toggleVisibility()}
        >
          Nascondi colonna
        </Menu.Item>
        <Menu.Item
          leftSection={<IconEye size={16} />}
          disabled={isAllColumnsVisible}
          onClick={() => table.toggleAllColumnsVisible()}
        >
          Mostra tutte le colonne
        </Menu.Item>
      </Menu.Dropdown>
    </Menu>
  );
}
