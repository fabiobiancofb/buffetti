import { queryClient } from '@/config/react-query';
import { publishMutation } from '@/utils/data-sync/data-sync-channel';

// Extract the collection root from a resource path:
// /v1/courses/42 -> /v1/courses ; /v1/courses/models/3 -> /v1/courses
export const collectionRoot = (path: string): string => {
  const match = path.match(/^(\/v1\/[^/]+)/);
  return match ? match[1] : path;
};

// Invalidate (and refetch, with refetchType 'active' by default) all mounted GET
// queries whose path starts with the resource's collection root.
interface InvalidateByPathOptions {
  skipResourceTree?: boolean;
}

export const invalidateByPath = (
  path: string,
  options?: InvalidateByPathOptions,
): void => {
  const root = collectionRoot(path);
  queryClient.invalidateQueries({
    predicate: (query) => {
      const queryPath = String(query.queryKey[1]);

      return (
        query.queryKey[0] === 'GET' &&
        queryPath.startsWith(root) &&
        (!options?.skipResourceTree ||
          (queryPath !== path && !queryPath.startsWith(`${path}/`)))
      );
    },
  });
};

// Called after a successful write: invalidates in the acting tab (which just
// wrote and needs to see its update) and notifies the other tabs via
// BroadcastChannel.
export const onMutationSuccess = (method: string, path: string): void => {
  invalidateByPath(path, { skipResourceTree: method === 'DELETE' });
  publishMutation(method, path);
};
