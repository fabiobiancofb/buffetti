import type { ApiResponse } from '@buffetti/types/call';

import {
  Loader,
  Select,
  type ComboboxLikeProps,
  type SelectProps,
} from '@mantine/core';
import { useMemo } from 'react';

import type { ApiQueryCall } from '@/types/api/api-call.type';
import type { ExtractArrayItem } from '@/types/utils';

import useApiQuery from '@/hooks/use-api-query';

const getOptionLabel = (
  option: NonNullable<ComboboxLikeProps['data']>[number],
): string => {
  if (typeof option === 'string') {
    return option;
  }

  if ('label' in option) {
    return String(option.label ?? '');
  }

  return String(option.group ?? '');
};

export interface AsyncSelectProps<
  TCall extends ApiQueryCall,
  TItem = ExtractArrayItem<ApiResponse<TCall>>,
> extends Omit<SelectProps, 'data'> {
  apiCall: Parameters<typeof useApiQuery<TCall>>;
  // Can return multiple options for one item (e.g. course + "- Refresher").
  getOption: (
    item: TItem,
  ) =>
    | NonNullable<ComboboxLikeProps['data']>[number]
    | NonNullable<ComboboxLikeProps['data']>[number][]
    | null;
  dropdownFooter?: React.ReactNode;
}

export default function AsyncSelect<
  TCall extends ApiQueryCall,
  TItem = ExtractArrayItem<ApiResponse<TCall>>,
>({
  apiCall,
  getOption,
  disabled,
  rightSection,
  dropdownFooter,
  ...selectProps
}: AsyncSelectProps<TCall, TItem>) {
  const { data, isLoading, isFetching } = useApiQuery(...apiCall);

  const options = useMemo(() => {
    let mapped: NonNullable<ComboboxLikeProps['data']>[number][] = [];

    if (!data) return mapped;

    const toOptions = (option: ReturnType<typeof getOption>) => {
      if (option === null) return [];
      return Array.isArray(option) ? option : [option];
    };

    if (Array.isArray(data)) {
      mapped = data.flatMap((item) => toOptions(getOption(item)));
    } else if (
      typeof data === 'object' &&
      'data' in data &&
      Array.isArray(data.data)
    ) {
      mapped = data.data.flatMap((item) => toOptions(getOption(item)));
    }

    mapped = [...mapped].sort((left, right) =>
      getOptionLabel(left).localeCompare(getOptionLabel(right), 'it', {
        sensitivity: 'base',
      }),
    );

    if (dropdownFooter) {
      mapped.push({ value: '__footer__', label: '' });
    }

    return mapped;
  }, [data, getOption, dropdownFooter]);

  return (
    <Select
      {...selectProps}
      data={options}
      disabled={disabled || isLoading}
      rightSection={isFetching ? <Loader size="xs" /> : rightSection}
      onChange={(value, option) => {
        if (value === '__footer__') return;
        selectProps.onChange?.(value, option);
      }}
      renderOption={(renderProps) => {
        if (renderProps.option.value === '__footer__') {
          return dropdownFooter;
        }
        return selectProps.renderOption
          ? selectProps.renderOption(renderProps)
          : renderProps.option.label;
      }}
    />
  );
}
