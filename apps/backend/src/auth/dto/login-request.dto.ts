import { LoginRequest } from '@buffetti-workspace/types/schemas';
import { createZodDto } from 'nestjs-zod';

export class LoginRequestDto extends createZodDto(LoginRequest) {}
