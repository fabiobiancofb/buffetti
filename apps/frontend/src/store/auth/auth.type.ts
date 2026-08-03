import type { ApiResponse, Auth } from '@buffetti/types/call';

import { type Me } from '@buffetti/types';
export type AuthStoreType = AuthStoreValueType & AuthStoreActions;
export interface AuthStoreValueType {
  isInitialized: boolean;
  user?: Me;
}

export interface AuthStoreActions {
  login: (
    nickname: string,
    password: string,
  ) => Promise<ApiResponse<typeof Auth.Login>>;
  logout: (removeSession?: boolean) => Promise<void>;
  refreshSession: () => Promise<void>;
  silentLogin: () => Promise<void>;
  updateUser: (value: AuthStoreValueType['user']) => void;
  invalidateCache: () => void;
}
