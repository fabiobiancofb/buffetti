import { z } from 'zod';

import type PermissionSubCategory from './type';

import PERMISSION_SUB_CATEGORIES from './const';

const PermissionSubCategorySchema: z.ZodType<PermissionSubCategory> = z.enum(
  PERMISSION_SUB_CATEGORIES,
);

export default PermissionSubCategorySchema;
