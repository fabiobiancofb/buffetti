import { Auth as AuthSchema } from '@buffetti-workspace/types/schemas';
import { createZodDto } from 'nestjs-zod';

export class Auth extends createZodDto(AuthSchema) {}
