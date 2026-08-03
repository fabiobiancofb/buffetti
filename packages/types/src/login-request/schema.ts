import { z } from 'zod';

import type LoginRequest from './type';

import { commonString } from '../util';

const LoginRequestSchema = z.object({
  nickname: commonString()
    .meta({ example: 'super.admin' })
    .describe('User nickname'),
  password: commonString().meta({ example: '12345' }).describe('User password'),
}) satisfies z.ZodType<LoginRequest>;

export default LoginRequestSchema;
