import type { useInfiniteQuery } from '@tanstack/react-query';
import type {
  ColumnDef,
  Row,
  RowData,
  Table,
  TableOptions,
} from '@tanstack/react-table';
import type { Dispatch, ReactNode, SetStateAction } from 'react';

export type MantineTableActions<TData extends RowData> = (
  row: Row<TData>,
) => ReactNode[];

export type MatineTableRenderToolbar<TData extends RowData> =
  | ((table: Table<TData>) => ReactNode)
  | ReactNode;

export interface MantineTableProps<
  TData extends RowData,
  TValue = unknown,
> extends Omit<
  TableOptions<TData>,
  'data' | 'columns' | 'getCoreRowModel' | 'columnResizeMode'
> {
  columns: ColumnDef<TData, TValue>[];
  data?: TData[];
  isLoading?: boolean;
  isDebouncedLoading: boolean;
  isFetching?: boolean;
  isFetchingNextPage: boolean;
  hasNextPage: boolean;
  fetchNextPage: ReturnType<typeof useInfiniteQuery>['fetchNextPage'];
  renderTopToolbar?: MatineTableRenderToolbar<TData>;
  renderBottomToolbar?: MatineTableRenderToolbar<TData>;
  emptyRows?: (() => ReactNode) | ReactNode | string;

  /**
   * Path to the outlet component, if provided it will be used to render the outlet component and hide the table in subpaths
   */
  outletPath?: string;
  actions?: MantineTableActions<TData>;

  isFullScreen: boolean;
  setIsFullScreen: Dispatch<SetStateAction<boolean>>;

  fullHeight?: boolean;
}
