import { Me as MeSchema } from '@buffetti-workspace/types/schemas';
import { createZodDto } from 'nestjs-zod';

export class Me extends createZodDto(MeSchema) {}
