import { z } from 'zod';

import type LoginType from './type';

import LOGIN_TYPES from './const';

const LoginTypeSchema: z.ZodType<LoginType> = z.enum(LOGIN_TYPES);

export default LoginTypeSchema;
