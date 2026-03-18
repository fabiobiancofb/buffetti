import { Test, type TestingModule } from '@nestjs/testing';

import { ConfigModule } from '@/config/config.module';

import { DatabaseService } from './database.service';

describe('DatabaseService', () => {
  // oxlint-disable-next-line init-declarations
  let service: DatabaseService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      imports: [ConfigModule],
      providers: [DatabaseService],
    }).compile();

    service = module.get<DatabaseService>(DatabaseService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
