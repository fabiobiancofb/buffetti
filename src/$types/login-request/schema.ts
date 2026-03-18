import { z } from 'zod';

import type LoginRequest from './type';

import { commonString } from '../util';

const LoginRequestSchema: z.ZodType<LoginRequest> = z.object({
  nickname: commonString()
    .meta({ example: 'super.tecnonews' })
    .describe('User nickname'),
  password: commonString().meta({ example: '12345' }).describe('User password'),
});

export default LoginRequestSchema;
