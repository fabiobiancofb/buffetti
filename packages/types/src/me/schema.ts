import { z } from 'zod';

import type Me from './type';

import PermissionSchema from '../permission/schema';

const MeSchema = z.object({
  id: z.number().describe('User ID'),
  firstName: z.string().describe('User first name'),
  lastName: z.string().describe('User last name'),
  nickname: z.string().describe('User nickname'),
  phoneNumber: z.string().nullable().describe('User phone number'),
  permissions: z.array(PermissionSchema).describe('User permissions'),
}) satisfies z.ZodType<Me>;

export default MeSchema;
