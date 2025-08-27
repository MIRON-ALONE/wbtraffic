import { Test, TestingModule } from '@nestjs/testing';
import { GooglesheetController } from './googlesheet.controller';

describe('GooglesheetController', () => {
  let controller: GooglesheetController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [GooglesheetController],
    }).compile();

    controller = module.get<GooglesheetController>(GooglesheetController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
