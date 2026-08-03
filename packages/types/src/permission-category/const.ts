import type { AssertExhaustive } from '../util';
import type PermissionCategory from './type';

const PERMISSION_CATEGORIES = ['users'] satisfies readonly PermissionCategory[];
const _check1: AssertExhaustive<
  PermissionCategory,
  typeof PERMISSION_CATEGORIES
> = true;

export default PERMISSION_CATEGORIES;
