import type { Permission } from '@buffetti-workspace/types';

import { SetMetadata } from '@nestjs/common';

export const PERMISSIONS = 'PERMISSIONS';
export const Permissions = (perms?: Permission | Permission[] | null) => {
  // oxlint-disable-next-line eqeqeq
  if (perms == null) {
    return SetMetadata(PERMISSIONS, null);
  }
  if (typeof perms === 'string') {
    return SetMetadata(PERMISSIONS, [perms]);
  }
  return SetMetadata(PERMISSIONS, [...perms]);
};
