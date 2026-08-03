import { useEffect } from 'react';

import { queryClient } from '@/config/react-query';
import { isDeletedResourceTree } from '@/utils/data-sync/deleted-resources';

/**
 * Refetches active GET queries when the tab returns to the foreground. Dirty
 * forms remain editable: `keepDirtyValues` preserves locally modified fields.
 */
const useRefetchOnFocus = (): void => {
  useEffect(() => {
    const handleVisibility = () => {
      if (document.visibilityState !== 'visible') return;
      queryClient.invalidateQueries({
        predicate: (query) =>
          query.queryKey[0] === 'GET' &&
          !isDeletedResourceTree(String(query.queryKey[1])),
      });
    };

    document.addEventListener('visibilitychange', handleVisibility);
    return () =>
      document.removeEventListener('visibilitychange', handleVisibility);
  }, []);
};

export default useRefetchOnFocus;
