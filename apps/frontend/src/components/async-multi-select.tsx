import type { ApiResponse } from '@buffetti/types/call';

import {
  Loader,
  MultiSelect,
  type ComboboxLikeProps,
  type MultiSelectProps,
} from '@mantine/core';
import { useMemo } from 'react';

import type { ApiQueryCall } from '@/types/api/api-call.type';
import type { ExtractArrayItem } from '@/types/utils';

import useApiQuery from '@/hooks/use-api-query';

export interface AsyncMultiSelectProps<
  TCall extends ApiQueryCall,
  TItem = ExtractArrayItem<ApiResponse<TCall>>,
> extends Omit<MultiSelectProps, 'data'> {
  apiCall: Parameters<typeof useApiQuery<TCall>>;
  getOption: (
    item: TItem,
  ) => NonNullable<ComboboxLikeProps['data']>[number] | null;
}

export default function AsyncMultiSelect<
  TCall extends ApiQueryCall,
  TItem = ExtractArrayItem<ApiResponse<TCall>>,
>({
  apiCall,
  getOption,
  disabled,
  rightSection,
  ...multiSelectProps
}: AsyncMultiSelectProps<TCall, TItem>) {
  const { data, isLoading, isFetching } = useApiQuery(...apiCall);

  const options = useMemo(() => {
    if (!data) return [];

    // Supports both plain-array and cursor ({ data: [...] }) responses.
    let items: TItem[] = [];
    if (Array.isArray(data)) {
      items = data;
    } else if (
      typeof data === 'object' &&
      'data' in data &&
      Array.isArray(data.data)
    ) {
      items = data.data;
    }

    return items.map((item) => getOption(item)).filter((o) => o !== null);
  }, [data, getOption]);

  return (
    <MultiSelect
      data={options}
      disabled={disabled || isLoading}
      rightSection={isFetching ? <Loader size="xs" /> : rightSection}
      {...multiSelectProps}
    />
  );
}
