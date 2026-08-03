// oxlint-disable typescript/ban-ts-comment
import type { ExtractZod } from '@buffetti/types/call';
import type {
  ColumnFiltersState,
  OnChangeFn,
  RowSelectionState,
  SortingState,
  VisibilityState,
} from '@tanstack/react-table';

import {
  useCallback,
  useMemo,
  useState,
  type Dispatch,
  type SetStateAction,
} from 'react';
import { useLocation } from 'react-router';

import type {
  ApiCallArgsObject,
  CursorApiQueryCall,
  CursorApiQueryCallDataItem,
  TableQuery,
} from '@/types/api/api-call.type';
import type { HasRequiredKeys } from '@/types/utils';

import useInfiniteApiQuery, {
  type InfiniteQueryBaseOptions,
  type InfiniteQueryOptions,
} from '@/hooks/use-infinite-api-query/use-infinite-api-query';
import useLoadingDebounce from '@/hooks/use-loading-debounce';
import { useTableFiltersStore } from '@/store/table-filters/table-filters.store';

import type { MantineTableProps } from '../mantine-table.props';

type Query<TApiQuery extends CursorApiQueryCall> = ExtractZod<
  TApiQuery,
  'query'
>[keyof ExtractZod<TApiQuery, 'query'>];

type TableQueryOptions<TQuery extends CursorApiQueryCall> =
  InfiniteQueryBaseOptions<TQuery> & ApiCallArgsObject<TQuery>;

type TableQueryParams<TQuery extends CursorApiQueryCall> =
  HasRequiredKeys<TableQueryOptions<TQuery>> extends true
    ? [options: TableQueryOptions<TQuery>]
    : [options?: TableQueryOptions<TQuery>];

type TableApiQueryOptions<TQuery extends CursorApiQueryCall> = [
  TQuery,
  ...TableQueryParams<TQuery>,
];

interface UseMantineTableProps<
  TApiQuery extends CursorApiQueryCall,
  TData extends CursorApiQueryCallDataItem<TApiQuery> =
    CursorApiQueryCallDataItem<TApiQuery>,
> {
  columns: MantineTableProps<TData>['columns'];
  outletPath?: MantineTableProps<TData>['outletPath'];
  apiQuery: TableApiQueryOptions<TApiQuery>;
  defaultQuery?: Query<TApiQuery>;
  defaultFilters?: ColumnFiltersState;
  defaultSorting?: SortingState;
  defaultColumnVisibility?: VisibilityState;
  state?: {
    rowSelection?: RowSelectionState;
    onRowSelectionChange?: Dispatch<SetStateAction<RowSelectionState>>;
  };
  getRowId?: (row: TData) => string;
  // Key used to preserve filters between navigations.
  // Defaults to the pathname for pages with a single table.
  persistKey?: string;
}

// Multi-select filters return strings, but some queries expect numeric IDs:
// convert arrays containing only numeric strings to number[].
const coerceNumericArray = (value: unknown): unknown =>
  Array.isArray(value)
    ? value.map((item) =>
        typeof item === 'string' &&
        item.trim() !== '' &&
        !Number.isNaN(Number(item))
          ? Number(item)
          : item,
      )
    : value;

export default function useMantineTable<
  TApiQuery extends CursorApiQueryCall,
  TData extends CursorApiQueryCallDataItem<TApiQuery> =
    CursorApiQueryCallDataItem<TApiQuery>,
>({
  columns,
  outletPath,
  apiQuery,
  defaultFilters = [],
  defaultSorting = [],
  defaultColumnVisibility = {},
  state,
  defaultQuery,
  getRowId,
  persistKey,
}: UseMantineTableProps<TApiQuery, TData>): MantineTableProps<TData> {
  const { pathname } = useLocation();
  const filtersKey = persistKey ?? pathname;

  const storedFilters = useTableFiltersStore((s) => s.filters[filtersKey]);
  const setStoredFilters = useTableFiltersStore((s) => s.setFilters);
  const columnFilters = storedFilters ?? defaultFilters;

  const onColumnFiltersChange = useCallback<OnChangeFn<ColumnFiltersState>>(
    (updater) => {
      const current =
        useTableFiltersStore.getState().filters[filtersKey] ?? defaultFilters;
      setStoredFilters(
        filtersKey,
        typeof updater === 'function' ? updater(current) : updater,
      );
    },
    [defaultFilters, filtersKey, setStoredFilters],
  );

  const [sorting, onSortingChange] = useState<SortingState>(defaultSorting);
  const [isFullScreen, setIsFullScreen] = useState(false);
  const [columnVisibility, onColumnVisibilityChange] =
    useState<VisibilityState>(defaultColumnVisibility);

  const memoizedColumns = useMemo(() => columns, [columns]);

  // Maps column id -> filter query key (or value mapper) when they differ
  // from the column id (meta.filter.queryName).
  const filterQueryNames = useMemo(() => {
    const names: Record<
      string,
      string | ((value: unknown) => Record<string, unknown>)
    > = {};
    for (const column of columns) {
      const queryName = column.meta?.filter?.queryName;
      const columnId =
        column.id ??
        ('accessorKey' in column && typeof column.accessorKey === 'string'
          ? column.accessorKey
          : undefined);
      if (queryName && columnId) names[columnId] = queryName;
    }
    return names;
  }, [columns]);

  const [def, ...tableQueryOptions] = apiQuery;
  const options = tableQueryOptions[0] ?? ({} as TableQueryOptions<TApiQuery>);

  const query = useMemo<TableQuery<TApiQuery>>(() => {
    const hasSorting = sorting.length > 0;
    const hasFilters = columnFilters.length > 0;
    return {
      //@ts-expect-error
      ...defaultQuery,
      // oxlint-disable-next-line unicorn/no-useless-spread
      ...((hasSorting
        ? {
            sort: sorting.map(({ id, desc }) => ({
              name: id,
              direction: desc ? 'desc' : 'asc',
            })),
          }
        : {
            //@ts-expect-error
            ...defaultQuery?.sort,
          }) satisfies TableQuery<TApiQuery>['sort']),
      ...((hasFilters
        ? {
            filters: columnFilters.reduce(
              (acc, { id, value }) => {
                const mapped = filterQueryNames[id];
                const coerced = coerceNumericArray(value);
                if (typeof mapped === 'function') {
                  Object.assign(
                    acc as Record<string, unknown>,
                    mapped(coerced),
                  );
                } else {
                  (acc as Record<string, unknown>)[mapped ?? id] = coerced;
                }

                return acc;
              },
              {
                //@ts-expect-error
                ...defaultQuery?.filters,
              } as TableQuery<TApiQuery>['filters'],
            ),
          }
        : {}) satisfies TableQuery<TApiQuery>['filters']),
    } as TableQuery<TApiQuery>;
  }, [sorting, columnFilters, defaultQuery, filterQueryNames]);

  const {
    data,
    isLoading,
    isError,
    error,
    isFetching,
    isFetchingNextPage,
    fetchNextPage,
    hasNextPage,
  } = useInfiniteApiQuery(def, {
    ...options,
    query,
  } as unknown as InfiniteQueryOptions<TApiQuery>);

  const isDebouncedLoading = useLoadingDebounce(isLoading);

  const allPages = (data?.pages?.flatMap((page) => page?.data ?? []) ??
    []) as TData[];

  if (isError) {
    throw error;
  }

  return {
    data: allPages,
    isLoading,
    isDebouncedLoading,
    isFetching,
    isFetchingNextPage,
    hasNextPage,
    fetchNextPage,
    columns: memoizedColumns,
    rowCount: allPages.length,
    getRowId,
    state: {
      columnFilters,
      sorting,
      rowSelection: state?.rowSelection,
      columnVisibility,
    },
    onColumnFiltersChange,
    onSortingChange,
    onRowSelectionChange: state?.onRowSelectionChange,
    onColumnVisibilityChange,
    outletPath,
    setIsFullScreen,
    isFullScreen,
  };
}
