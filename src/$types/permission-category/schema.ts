import { z } from 'zod';

import type PermissionCategory from './type';

import PERMISSION_CATEGORIES from './const';

const PermissionCategorySchema: z.ZodType<PermissionCategory> = z.enum(
  PERMISSION_CATEGORIES,
);

export default PermissionCategorySchema;
