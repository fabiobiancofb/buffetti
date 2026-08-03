import type useMantineTable from '@components/mantine-table/hooks/use-mantine-table';

import parseCSSVarId from '@components/mantine-table/utils/parse-css-var-id';
import { Table as MantineTable } from '@mantine/core';
import { type RowData, type Table as TableType } from '@tanstack/react-table';
import { useMemo } from 'react';

import TableBody from '../table-body';
import TableHead from '../table-head';

interface TableProps<TData extends RowData> {
  table: TableType<TData>;
  tableScrollAreaRef: HTMLDivElement | null;
  fetchNextPage: ReturnType<typeof useMantineTable>['fetchNextPage'];
}
export default function Table<TData extends RowData>({
  table,
  tableScrollAreaRef,
  fetchNextPage,
}: TableProps<TData>) {
  const {
    options: { columns },
    getState,
    getFlatHeaders,
  } = table;
  const { columnVisibility, columnSizing, columnSizingInfo } = getState();

  const columnSizeVars = useMemo(() => {
    const headers = getFlatHeaders();
    const colSizes: Record<string, number> = {};
    for (const header of headers) {
      const colSize = header.getSize();
      colSizes[`--header-${parseCSSVarId(header.id)}-size`] = colSize;
      colSizes[`--col-${parseCSSVarId(header.column.id)}-size`] = colSize;
    }
    return colSizes;

    // oxlint-disable-next-line eslint-plugin-react-hooks/exhaustive-deps
  }, [columns, columnSizing, columnSizingInfo, columnVisibility]);

  return (
    <MantineTable
      stickyHeader
      style={{
        ...columnSizeVars,
        display: 'grid',
        position: 'relative',
      }}
    >
      <TableHead table={table} />
      <TableBody
        table={table}
        tableScrollAreaRef={tableScrollAreaRef}
        fetchNextPage={fetchNextPage}
      />
    </MantineTable>
  );
}
