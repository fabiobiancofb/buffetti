import { memo, type PropsWithChildren } from 'react';
import { Navigate } from 'react-router';

import { useAuth } from '@/store/auth/auth.store.ts';

const AuthGuard = ({ children }: PropsWithChildren) => {
  const isLoggedIn = useAuth((state) => Boolean(state.user));

  if (!isLoggedIn) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default memo(AuthGuard);
