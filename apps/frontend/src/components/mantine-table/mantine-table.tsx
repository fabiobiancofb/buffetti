import { Center, ScrollArea, Text } from '@mantine/core';
import {
  getCoreRowModel,
  useReactTable,
  type ColumnDef,
  type RowData,
} from '@tanstack/react-table';
import { useMemo, useState } from 'react';
import { Outlet, useLocation } from 'react-router';

import type { MantineTableProps } from './mantine-table.props';

import Table from './components/table';
import TopToolbar from './components/top-toolbar';
import './mantine-table.css';
import getInternalColumns from './utils/get-internal-columns';

// Filtering is server-side (manualFiltering): a custom filterFn prevents
// TanStack's 'auto' resolution to inNumberRange on numeric columns, whose
// autoRemove silently drops plain-number filter values. autoRemove still
// clears empty values (null from cleared selects/dates, '', empty arrays).
const manualFilterFn = Object.assign(() => true, {
  autoRemove: (value: unknown) =>
    value == null ||
    value === '' ||
    (Array.isArray(value) && value.length === 0),
});

export default function MantineTable<TData extends RowData, TValue = unknown>({
  columns,
  data,
  isLoading,
  isDebouncedLoading,
  renderTopToolbar,
  renderBottomToolbar,
  outletPath,
  actions,
  isFullScreen,
  setIsFullScreen,
  enableColumnPinning = true,
  enableColumnFilters = true,
  enableColumnResizing = true,
  enableMultiSort = true,
  maxMultiSortColCount = 3,
  manualPagination = true,
  manualFiltering = true,
  manualSorting = true,
  enableRowSelection = false,
  initialState,
  isFetching,
  isFetchingNextPage,
  hasNextPage,
  fetchNextPage,
  emptyRows,
  onColumnVisibilityChange,
  fullHeight = false,
  ...tableOptions
}: MantineTableProps<TData, TValue>) {
  const location = useLocation();
  const hideTable = useMemo(() => {
    if (outletPath == null) return false;
    return location.pathname !== outletPath;
  }, [outletPath, location]);

  const [tableScrollAreaRef, setTableScrollAreaRef] =
    useState<HTMLDivElement | null>(null);

  const isEmpty = !isDebouncedLoading && (!data || data.length === 0);
  const EmptyRowsComponent = useMemo(() => {
    if (emptyRows == null || typeof emptyRows === 'string') {
      return (
        <Center py="xl">
          <Text c="dimmed" fs="italic">
            {emptyRows ?? 'Nessun risultato trovato'}
          </Text>
        </Center>
      );
    }

    return typeof emptyRows === 'function' ? emptyRows() : emptyRows;
  }, [emptyRows]);

  const memoizedColumns = useMemo<ColumnDef<TData, TValue>[]>(
    () =>
      getInternalColumns(columns, {
        enableRowSelection:
          typeof enableRowSelection === 'boolean' ? enableRowSelection : true,
        actions,
      }),

    [columns, actions, enableRowSelection],
  );

  const table = useReactTable<TData>({
    ...tableOptions,
    columns: memoizedColumns,
    data: isDebouncedLoading
      ? (Array.from({ length: 10 }).fill(null) as TData[])
      : (data ?? []),
    getCoreRowModel: getCoreRowModel(),
    defaultColumn: { filterFn: manualFilterFn },
    onColumnVisibilityChange,
    columnResizeMode: 'onChange',
    enableColumnFilters,
    enableColumnResizing,
    enableColumnPinning,
    manualPagination,
    manualFiltering,
    manualSorting,
    enableMultiSort,
    maxMultiSortColCount,
    enableRowSelection,
    initialState: {
      ...initialState,
      columnPinning: {
        left: [...(initialState?.columnPinning?.left ?? [])],
        right: [...(initialState?.columnPinning?.right ?? []), 'actions'],
      },
    },
    meta: {
      isLoading,
      isFullScreen,
      isFetching,
      isFetchingNextPage,
      hasNextPage,
      isDebouncedLoading,
    },
  });

  const RenderTopToolbar = useMemo(() => {
    if (typeof renderTopToolbar === 'function') {
      return renderTopToolbar(table);
    }
    return renderTopToolbar;
  }, [renderTopToolbar, table]);

  const RenderBottomToolbar = useMemo(() => {
    if (typeof renderBottomToolbar === 'function') {
      return renderBottomToolbar(table);
    }
    return renderBottomToolbar;
  }, [renderBottomToolbar, table]);

  return (
    <>
      <div
        className={`mantine${hideTable ? ' hidden' : ''}${fullHeight ? ' fullHeight' : ''}${isFullScreen ? ' fullscreen' : ''}`}
      >
        <div className="topToolbar">
          <div>{RenderTopToolbar}</div>
          <TopToolbar
            table={table}
            isFullScreen={isFullScreen}
            setIsFullScreen={setIsFullScreen}
          />
        </div>

        <div className="tableContainer">
          <ScrollArea
            w="100%"
            h="100%"
            viewportRef={(node) => {
              if (tableScrollAreaRef == null && node != null) {
                setTableScrollAreaRef(node);
              }
            }}
            style={{
              position: 'relative',
            }}
          >
            <Table
              table={table}
              tableScrollAreaRef={tableScrollAreaRef}
              fetchNextPage={fetchNextPage}
            />
            {isEmpty && (
              <div style={{ width: '100%', position: 'relative', zIndex: 1 }}>
                {EmptyRowsComponent}
              </div>
            )}
          </ScrollArea>
        </div>
        <div className="bottomToolbar">
          <div>{RenderBottomToolbar}</div>
          {/* <BottomToolbar table={table} /> */}
        </div>
      </div>
      {outletPath && <Outlet />}
    </>
  );
}
