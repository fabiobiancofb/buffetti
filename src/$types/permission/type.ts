import type PermissionCategory from '../permission-category/type';
import type PermissionSubCategory from '../permission-sub-category/type';

type Permission =
  | 'super'
  | PermissionCategory
  | `${PermissionCategory}.${PermissionSubCategory}`;

export default Permission;
