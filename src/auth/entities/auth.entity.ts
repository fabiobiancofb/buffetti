import { Auth as AuthSchema } from '@t/schemas';
import { createZodDto } from 'nestjs-zod';

export class Auth extends createZodDto(AuthSchema) {}
