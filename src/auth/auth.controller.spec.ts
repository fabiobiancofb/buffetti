import { Test, type TestingModule } from '@nestjs/testing';

import { ConfigModule } from '@/config/config.module';
import { DatabaseModule } from '@/database/database.module';

import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { jwtModule } from './internal';

describe('AuthController', () => {
  // oxlint-disable-next-line init-declarations
  let controller: AuthController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      imports: [ConfigModule, DatabaseModule, jwtModule()],
      controllers: [AuthController],
      providers: [AuthService],
    }).compile();

    controller = module.get<AuthController>(AuthController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
