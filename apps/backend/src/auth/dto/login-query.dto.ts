import { LoginType } from '@buffetti-workspace/types/schemas';
import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';

const LoginQuery = z.object({
  type: LoginType.optional().describe('Login type'),
});

export class LoginQueryDto extends createZodDto(LoginQuery) {}
