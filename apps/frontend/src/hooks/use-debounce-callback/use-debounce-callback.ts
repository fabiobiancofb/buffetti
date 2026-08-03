import { debounce } from 'lodash';
import { useCallback, useEffect, useMemo, type DependencyList } from 'react';

export default function useDebounceCallback<
  T extends (...args: unknown[]) => unknown,
>(callback: T, deps: DependencyList, delay: number) {
  const debouncedCallback = useMemo(
    () => debounce<T>(callback, delay),
    // oxlint-disable-next-line eslint-plugin-react-hooks/exhaustive-deps
    [callback, delay, ...deps],
  );

  useEffect(
    () => () => {
      debouncedCallback.cancel();
    },
    [debouncedCallback],
  );

  return useCallback(debouncedCallback, [debouncedCallback]);
}
