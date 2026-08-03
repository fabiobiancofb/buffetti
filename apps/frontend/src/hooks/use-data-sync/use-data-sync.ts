import { useEffect } from 'react';

import { invalidateByPath } from '@/utils/api-call/invalidate-by-path';
import { subscribeMutation } from '@/utils/data-sync/data-sync-channel';
import { markDeleted } from '@/utils/data-sync/deleted-resources';

/**
 * Listens for writes made in other tabs of the same browser and invalidates
 * related active queries so every tab stays synchronized. Dirty forms remain
 * editable: `keepDirtyValues` preserves locally modified fields.
 */
const useDataSync = (): void => {
  useEffect(
    () =>
      subscribeMutation((event) => {
        if (event.method === 'DELETE') markDeleted(event.path);
        invalidateByPath(event.path, {
          skipResourceTree: event.method === 'DELETE',
        });
      }),
    [],
  );
};

export default useDataSync;
