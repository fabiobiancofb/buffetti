import type { Column, Row, RowData } from '@tanstack/react-table';

export default function getMetaHref<TData extends RowData>(
  column: Column<TData>,
  row: Row<TData>,
): string | undefined {
  if (row.original == null) return undefined;
  if (typeof column.columnDef.meta?.href === 'function') {
    return column.columnDef.meta.href(row);
  }
  return column.columnDef.meta?.href;
}
