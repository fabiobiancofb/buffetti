import type useMantineTable from '@components/mantine-table/hooks/use-mantine-table';

import { getCommonPinningStyles } from '@components/mantine-table/utils/get-common-pinning-styles';
import getMetaHref from '@components/mantine-table/utils/get-meta-href';
// oxlint-disable no-nested-ternary
import { Anchor, Box, Flex, Loader, Skeleton, Table } from '@mantine/core';
import {
  flexRender,
  type Row,
  type RowData,
  type Table as TableType,
} from '@tanstack/react-table';
import { useVirtualizer } from '@tanstack/react-virtual';
import { useEffect, useRef } from 'react';
import { Link } from 'react-router';

interface TableBodyProps<TData extends RowData> {
  table: TableType<TData>;
  tableScrollAreaRef: HTMLDivElement | null;
  fetchNextPage: ReturnType<typeof useMantineTable>['fetchNextPage'];
}

export default function TableBody<TData extends RowData>({
  table,
  tableScrollAreaRef,
  fetchNextPage,
}: TableBodyProps<TData>) {
  const isDebouncedLoading = table.options.meta?.isDebouncedLoading ?? false;
  const isFetchingNextPage = table.options.meta?.isFetchingNextPage ?? false;
  const isFetchingRef = useRef(false);

  const hasNextPage = table.options.meta?.hasNextPage ?? false;
  const { rows } = table.getRowModel();
  const rowVirtualizer = useVirtualizer<HTMLDivElement, HTMLDivElement>({
    count: hasNextPage ? rows.length + 1 : rows.length,
    getScrollElement: () => tableScrollAreaRef,
    estimateSize: () => 35,
    //measure dynamic row height, except in firefox because it measures table border height incorrectly
    measureElement:
      globalThis?.window !== undefined &&
      !navigator.userAgent.includes('Firefox')
        ? (element) => element?.getBoundingClientRect().height
        : undefined,
    overscan: 5,
  });
  const virtualItems = rowVirtualizer.getVirtualItems();

  useEffect(() => {
    if (isDebouncedLoading || isFetchingNextPage || !hasNextPage) return;

    // oxlint-disable-next-line unicorn/prefer-negative-index
    const lastVirtualItem = virtualItems.at(virtualItems.length - 1);
    if (lastVirtualItem != null && lastVirtualItem.index >= rows.length - 1) {
      if (isFetchingRef.current) return;
      isFetchingRef.current = true;

      fetchNextPage();
    }
  }, [
    hasNextPage,
    fetchNextPage,
    rows.length,
    isFetchingNextPage,
    isDebouncedLoading,
    virtualItems,
  ]);

  useEffect(() => {
    if (!isFetchingNextPage) {
      isFetchingRef.current = false;
    }
  }, [isFetchingNextPage]);

  return (
    <Table.Tbody
      style={{
        display: 'grid',
        position: 'relative',
        height: `${rowVirtualizer.getTotalSize()}px`,
      }}
    >
      {virtualItems.map((virtualRow) => {
        const isLoaderRow = virtualRow.index > rows.length - 1;

        const row = rows[virtualRow.index] as Row<TData>;
        return (
          <Table.Tr
            key={isLoaderRow ? 'loader' : row.id}
            data-index={virtualRow.index}
            ref={(node) => {
              rowVirtualizer.measureElement(node);
            }}
            style={{
              display: 'flex',
              boxSizing: 'border-box',
              width: '100%',
              position: 'absolute',
              transform: `translateY(${virtualRow.start}px)`,
              borderBottom: '1px solid var(--divider-color)',
            }}
          >
            {!isLoaderRow ? (
              row.getVisibleCells().map((cell) => {
                const { column } = cell;

                const href = getMetaHref(column, row);
                return (
                  <Table.Td
                    key={cell.id}
                    align="left"
                    style={{
                      ...getCommonPinningStyles(column),
                      overflow: 'hidden',
                    }}
                  >
                    {cell.row.original == null || isDebouncedLoading ? (
                      <Skeleton width="100%" height={25} />
                    ) : href != null ? (
                      <Anchor
                        to={href}
                        component={Link}
                        className="tableCellContent"
                        fw={600}
                        truncate="end"
                        size="sm"
                        c="textTitle"
                      >
                        {flexRender(column.columnDef.cell, cell.getContext())}
                      </Anchor>
                    ) : (
                      <Box
                        className="tableCellContent"
                        style={{
                          fontSize: 'var(--mantine-font-size-sm)',
                          fontWeight: 'var(--mantine-font-weight-normal)',
                          color: 'var(--mantine-color-textDefault-0)',
                        }}
                      >
                        {flexRender(column.columnDef.cell, cell.getContext())}
                      </Box>
                    )}
                  </Table.Td>
                );
              })
            ) : isLoaderRow && isFetchingNextPage ? (
              <Table.Td
                style={{
                  width: '100%',
                  backgroundColor: 'var(--mantine-color-bgDefault-0)',
                }}
              >
                <Flex justify="center" align="center" w="100%">
                  <Loader c="primary" />
                </Flex>
              </Table.Td>
            ) : null}
          </Table.Tr>
        );
      })}
    </Table.Tbody>
  );
}
