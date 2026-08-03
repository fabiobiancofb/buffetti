import type { Permission } from '@buffetti/types';

import { Outlet } from 'react-router';

import usePermissions from '@/hooks/use-permissions';

import FallbackPage from './fallback-page';

interface PermissionGateProps {
  /**
   * The required permission to view the content
   */
  permission: Permission | Permission[];

  /**
   * Content to display if permission is granted or if there's no children outlet from router
   */
  children?: React.ReactNode;

  /**
   * If true, will show fallback content when permission is denied
   */
  withFallback?: boolean;

  enabled?: boolean;
}

/**
 * Component that gates content based on user permissions
 * Can be used both as a wrapper for components and as a route guard
 */
export default function PermissionGate({
  permission,
  children,
  withFallback = false,
  enabled = true,
}: PermissionGateProps) {
  const hasPermission = usePermissions();

  // If permission is denied
  if (
    enabled &&
    ((Array.isArray(permission) &&
      permission.every((p) => !hasPermission(p))) ||
      (!Array.isArray(permission) && !hasPermission(permission)))
  ) {
    // Return fallback if enabled, otherwise empty fragment
    return withFallback ? <FallbackPage /> : null;
  }

  // If children are provided, render them
  // Otherwise, render the route's outlet
  return children ?? <Outlet />;
}
