import { Me as MeSchema } from '@t/schemas';
import { createZodDto } from 'nestjs-zod';

export class Me extends createZodDto(MeSchema) {}
