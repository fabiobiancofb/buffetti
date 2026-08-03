import { z } from 'zod';

import type Permission from './type';

import PERMISSIONS from './const';

const PermissionSchema: z.ZodType<Permission> = z.enum(PERMISSIONS);

export default PermissionSchema;
