import type { RowData, Table } from '@tanstack/react-table';

import {
  ActionIcon,
  Divider,
  Flex,
  Menu,
  ScrollArea,
  Switch,
  Text,
  Tooltip,
} from '@mantine/core';
import { IconColumns } from '@tabler/icons-react';

import {
  TABLE_ACTIONS_COLUMN,
  TABLE_ROW_SELECTION_COLUMN,
} from '@/components/mantine-table/constants/internal-columns';

interface VisibilityColumnsMenuProps<TData extends RowData> {
  table: Table<TData>;
}
export default function VisibilityColumnsMenu<TData extends RowData>({
  table,
}: VisibilityColumnsMenuProps<TData>) {
  return (
    <Menu closeOnItemClick={false} shadow="md" width={250}>
      <Menu.Target>
        <Tooltip label="Mostra/Nascondi colonne">
          <ActionIcon
            variant="subtle"
            size="lg"
            aria-label="Mostra/Nascondi colonne"
          >
            <IconColumns size={20} />
          </ActionIcon>
        </Tooltip>
      </Menu.Target>

      <Menu.Dropdown>
        <Text size="xs" fw={700} px="sm" py="xs" c="dimmed">
          CONFIGURAZIONE COLONNE
        </Text>
        <Divider />

        <ScrollArea.Autosize mah={350} p="xs">
          <Flex direction="column" gap="xs">
            {table
              .getAllLeafColumns()
              .filter(
                (c) =>
                  c.id !== TABLE_ROW_SELECTION_COLUMN &&
                  c.id !== TABLE_ACTIONS_COLUMN,
              )
              .map((column) => {
                const label =
                  typeof column.columnDef.header === 'string'
                    ? column.columnDef.header
                    : column.id;

                return (
                  <Menu.Item
                    key={column.id}
                    p={4}
                    onClick={column.getToggleVisibilityHandler()}
                  >
                    <Switch
                      size="xs"
                      label={label}
                      checked={column.getIsVisible()}
                      onChange={() => {
                        column.toggleVisibility();
                      }}
                      styles={{
                        track: { cursor: 'pointer' },
                        label: {
                          cursor: 'pointer',
                          flex: 1,
                          fontSize: '12px',
                        },
                        root: { pointerEvents: 'none' },
                      }}
                    />
                  </Menu.Item>
                );
              })}
          </Flex>
        </ScrollArea.Autosize>

        <Divider />
        <Menu.Item onClick={() => table.toggleAllColumnsVisible(true)}>
          <Text size="xs" c="blue" ta="center" fw={600}>
            Mostra tutte
          </Text>
        </Menu.Item>
      </Menu.Dropdown>
    </Menu>
  );
}
