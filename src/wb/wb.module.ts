import { Module } from '@nestjs/common';
import { WbService } from './wb.service';
import { WbController } from './wb.controller';
import { KnexModule } from 'src/knex/knex.module';
import { KnexService } from 'src/knex/knex.service';

@Module({
  imports: [KnexModule],
  providers: [WbService, KnexService],
  controllers: [WbController],
  exports: [WbService],
})
export class WbModule {}
