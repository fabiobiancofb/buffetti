import { z } from 'zod';

import type Auth from './type';

import MeSchema from '../me/schema';

const AuthSchema: z.ZodType<Auth> = z.object({
  accessToken: z.string().describe('Access token'),
  refreshToken: z.string().describe('Refresh token'),
  user: MeSchema.describe('User'),
});

export default AuthSchema;
