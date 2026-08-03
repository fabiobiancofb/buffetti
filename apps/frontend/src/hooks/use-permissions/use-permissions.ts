import type { Permission } from '@buffetti/types';

import { useCallback, useMemo } from 'react';

import { useAuth } from '@/store/auth/auth.store';

interface UsePermissionsProps {
  /**
   * If true, will not check if the user has the permission, but will return true
   */
  disabledCheck?: boolean;
}

/**
 * Hook to handle user permissions
 */
export default (params?: UsePermissionsProps) => {
  const { disabledCheck = false } = params ?? {};
  // Get user permissions from auth store
  const permissions = useAuth((state) => state.user?.permissions);
  const perms = useMemo(() => new Set(permissions), [permissions]);

  const hasPermission = useCallback(
    (requiredPermission: Permission) =>
      disabledCheck || perms.has(requiredPermission),
    [perms, disabledCheck],
  );

  return hasPermission;
};
