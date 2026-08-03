import type { RowData } from '@tanstack/react-table';

import { ActionIcon, Tooltip } from '@mantine/core';
import { IconArrowsMaximize, IconArrowsMinimize } from '@tabler/icons-react';

import type { MantineTableProps } from '@/components/mantine-table/mantine-table.props';

type FullscreenToggleProps<TData extends RowData> = Pick<
  MantineTableProps<TData>,
  'isFullScreen' | 'setIsFullScreen'
>;

export default function FullscreenToggle<TData extends RowData>({
  isFullScreen,
  setIsFullScreen,
}: FullscreenToggleProps<TData>) {
  return (
    <Tooltip
      label={
        isFullScreen ? 'Esci dallo schermo intero' : 'Entra in schermo intero'
      }
    >
      <ActionIcon
        variant="subtle"
        onClick={() => setIsFullScreen(!isFullScreen)}
        size="lg"
        aria-label={
          isFullScreen ? 'Esci dallo schermo intero' : 'Entra in schermo intero'
        }
      >
        {!isFullScreen ? (
          <IconArrowsMaximize size={20} />
        ) : (
          <IconArrowsMinimize size={20} />
        )}
      </ActionIcon>
    </Tooltip>
  );
}
