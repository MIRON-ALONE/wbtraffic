import { Test, TestingModule } from '@nestjs/testing';
import { KnexController } from './knex.controller';

describe('KnexController', () => {
  let controller: KnexController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [KnexController],
    }).compile();

    controller = module.get<KnexController>(KnexController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
