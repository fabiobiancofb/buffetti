import {
  TABLE_ACTIONS_COLUMN,
  TABLE_ROW_SELECTION_COLUMN,
} from '@components/mantine-table/constants/internal-columns';
import { getCommonPinningStyles } from '@components/mantine-table/utils/get-common-pinning-styles';
// oxlint-disable unicorn/no-nested-ternary
import { Flex, Table as MantineTable, Text } from '@mantine/core';
import {
  flexRender,
  type RowData,
  type Table as TableType,
} from '@tanstack/react-table';

import TableFilter from './table-filter';
import TableHeadMenu from './table-head-menu';
import './table-head.css';
import TableSorting from './table-sorting';

interface TableHeadProps<TData extends RowData> {
  table: TableType<TData>;
}

export default function TableHead<TData extends RowData>({
  table,
}: TableHeadProps<TData>) {
  const isDebouncedLoading = table.options.meta?.isDebouncedLoading ?? false;
  return (
    <MantineTable.Thead
      style={{
        display: 'grid',
        position: 'sticky',
        top: 0,
        zIndex: 2,
      }}
    >
      {table.getHeaderGroups().map((headerGroup) => (
        <MantineTable.Tr
          key={headerGroup.id}
          style={{
            backgroundColor: 'var(--mantine-color-bgDefault-0)',
            display: 'flex',
            position: 'sticky',
            top: 0,
          }}
        >
          {headerGroup.headers.map((header) => {
            const { column } = header;
            const canSort = column.getCanSort();
            const isSorted = column.getIsSorted();
            const ariaSort = isSorted
              ? isSorted === 'asc'
                ? 'ascending'
                : 'descending'
              : 'none';
            const hasCustomHeader =
              typeof header.column.columnDef.header === 'function';
            const isRowSelectionColumn =
              header.column.id === TABLE_ROW_SELECTION_COLUMN;
            const isActionsColumn = header.column.id === TABLE_ACTIONS_COLUMN;

            return (
              <MantineTable.Th
                key={header.id}
                align="left"
                aria-sort={ariaSort}
                colSpan={header.colSpan}
                style={{
                  flexDirection: 'column',
                  overflow: 'visible',
                  userSelect: 'none',
                  verticalAlign: 'top',
                  ...getCommonPinningStyles(column),
                }}
              >
                {header.isPlaceholder ? null : (
                  <div
                    className={`tableHeaderTitle ${canSort && !isDebouncedLoading ? 'sortable' : ''}`}
                    role={canSort && !isDebouncedLoading ? 'button' : undefined}
                    tabIndex={canSort && !isDebouncedLoading ? 0 : undefined}
                    onClick={
                      isDebouncedLoading
                        ? undefined
                        : column.getToggleSortingHandler()
                    }
                    onKeyDown={
                      canSort && !isDebouncedLoading
                        ? (e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              column.getToggleSortingHandler()?.(
                                e as unknown as MouseEvent,
                              );
                            }
                          }
                        : undefined
                    }
                  >
                    {hasCustomHeader ? (
                      flexRender(column.columnDef.header, header.getContext())
                    ) : (
                      <Text
                        size="sm"
                        c="light-dark(var(--mantine-color-primary-8),var(--mantine-color-primary-4))"
                        fw={600}
                        truncate="end"
                      >
                        {header.column.columnDef.header as string}
                      </Text>
                    )}

                    <Flex gap="xs" align="center" mih={26}>
                      {canSort ? (
                        <TableSorting sortDirection={isSorted} />
                      ) : null}
                      {!isActionsColumn && !isRowSelectionColumn && (
                        <TableHeadMenu
                          header={header}
                          table={table}
                          disabled={isDebouncedLoading}
                        />
                      )}
                    </Flex>
                  </div>
                )}

                {!header.isPlaceholder &&
                  header.column.getCanFilter() &&
                  column.columnDef.meta?.filter != null && (
                    <div className="filterContainer">
                      <TableFilter column={column} />
                    </div>
                  )}

                {header.column.getCanResize() && !isDebouncedLoading && (
                  <div
                    // oxlint-disable-next-line react/jsx-props-no-spreading
                    {...{
                      onDoubleClick: () => {
                        header.column.resetSize();
                      },
                      onMouseDown: header.getResizeHandler(),
                      onTouchStart: header.getResizeHandler(),
                      className: `resizer ${header.column.getIsResizing() ? 'isResizing' : ''}`,
                    }}
                  />
                )}
              </MantineTable.Th>
            );
          })}
        </MantineTable.Tr>
      ))}
    </MantineTable.Thead>
  );
}
