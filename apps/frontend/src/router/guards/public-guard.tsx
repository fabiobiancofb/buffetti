import { type PropsWithChildren, memo } from 'react';
import { Navigate } from 'react-router';

import { useAuth } from '@/store/auth/auth.store.ts';

//Guard that protects public routes
/**
 * A component to guard access to public routes and redirect authenticated users.
 */
const PublicGuard = ({ children }: PropsWithChildren) => {
  const isLoggedIn = useAuth((state) => Boolean(state.user));

  if (isLoggedIn) {
    return <Navigate to="/" replace />;
  }

  return children;
};

export default memo(PublicGuard);
