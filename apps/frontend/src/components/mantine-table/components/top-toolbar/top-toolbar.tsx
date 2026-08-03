import type { MantineTableProps } from '@components/mantine-table/mantine-table.props';
import type { RowData, Table } from '@tanstack/react-table';

import { Flex } from '@mantine/core';

import FullscreenToggle from './components/fullscreen-toogle';
import VisibilityColumnsMenu from './components/visibility-columns-menu';

interface TopToolbarProps<TData extends RowData> extends Pick<
  MantineTableProps<TData>,
  'isFullScreen' | 'setIsFullScreen'
> {
  table: Table<TData>;
}

export default function TopToolbar<TData extends RowData>({
  isFullScreen,
  setIsFullScreen,
  table,
}: TopToolbarProps<TData>) {
  return (
    <Flex gap="sm" align="center">
      <VisibilityColumnsMenu table={table} />
      <FullscreenToggle
        isFullScreen={isFullScreen}
        setIsFullScreen={setIsFullScreen}
      />
    </Flex>
  );
}
