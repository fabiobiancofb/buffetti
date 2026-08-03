import type { AssertExhaustive } from '../util';
import type PermissionSubCategory from './type';

const PERMISSION_SUB_CATEGORIES = [
  'read',
  'create',
  'update',
  'delete',
] satisfies readonly PermissionSubCategory[];
const _check2: AssertExhaustive<
  PermissionSubCategory,
  typeof PERMISSION_SUB_CATEGORIES
> = true;

export default PERMISSION_SUB_CATEGORIES;
