import type { AssertExhaustive } from '../util';
import type Permission from './type';

import PERMISSION_CATEGORIES from '../permission-category/const';
import PERMISSION_SUB_CATEGORIES from '../permission-sub-category/const';

const PERMISSIONS = [
  'super',
  ...PERMISSION_CATEGORIES,
  ...PERMISSION_CATEGORIES.flatMap((c) =>
    PERMISSION_SUB_CATEGORIES.map((s) => `${c}.${s}` satisfies Permission),
  ),
] satisfies readonly Permission[];
const _check3: AssertExhaustive<Permission, typeof PERMISSIONS> = true;

export default PERMISSIONS;
