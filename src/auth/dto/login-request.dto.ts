import { LoginRequest } from '@t/schemas';
import { createZodDto } from 'nestjs-zod';

export class LoginRequestDto extends createZodDto(LoginRequest) {}
