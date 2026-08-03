import type { RowData, Table } from '@tanstack/react-table';

import classes from './bottom-toolbar.module.css';

interface BottomToolbarProps<TData extends RowData> {
  table: Table<TData>;
}
export default function BottomToolbar<TData extends RowData>({
  table,
}: BottomToolbarProps<TData>) {
  return (
    <div className={classes.bottomToolbar}>
      <button
        onClick={() => {
          table.firstPage();
        }}
        disabled={!table.getCanPreviousPage()}
        aria-label="Prima pagina"
      >
        {'<<'}
      </button>
      <button
        onClick={() => {
          table.previousPage();
        }}
        disabled={!table.getCanPreviousPage()}
        aria-label="Pagina precedente"
      >
        {'<'}
      </button>
      <button
        onClick={() => {
          table.nextPage();
        }}
        disabled={!table.getCanNextPage()}
        aria-label="Pagina successiva"
      >
        {'>'}
      </button>
      <button
        onClick={() => {
          table.lastPage();
        }}
        disabled={!table.getCanNextPage()}
        aria-label="Ultima pagina"
      >
        {'>>'}
      </button>
      <span aria-live="polite" aria-atomic="true">
        <div>Pagina</div>
        <strong>
          {table.getState().pagination.pageIndex + 1} di{' '}
          {table.getPageCount().toLocaleString()}
        </strong>
      </span>
      <span>
        | Vai a pagina:
        <input
          type="number"
          min="1"
          max={table.getPageCount()}
          defaultValue={table.getState().pagination.pageIndex + 1}
          aria-label="Vai a pagina"
          onChange={(e) => {
            const page = e.target.value ? Number(e.target.value) - 1 : 0;
            table.setPageIndex(page);
          }}
        />
      </span>
      <select
        value={table.getState().pagination.pageSize}
        onChange={(e) => {
          table.setPageSize(Number(e.target.value));
        }}
        aria-label="Righe per pagina"
      >
        {[10, 20, 30, 40, 50].map((pageSize) => (
          <option key={pageSize} value={pageSize}>
            Mostra {pageSize}
          </option>
        ))}
      </select>
    </div>
  );
}
