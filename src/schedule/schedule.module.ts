import { Module } from '@nestjs/common';
import { ScheduleController } from './schedule.controller';
import { Knex } from 'knex';
import { KnexModule } from 'src/knex/knex.module';
import { WbModule } from 'src/wb/wb.module';
import { GooglesheetModule } from 'src/googlesheet/googlesheet.module';
import { KnexService } from 'src/knex/knex.service';
import { WbService } from 'src/wb/wb.service';
import { GooglesheetService } from 'src/googlesheet/googlesheet.service';
import { ScheduleService } from './schedule.service';

@Module({
  imports: [KnexModule, WbModule, GooglesheetModule],
  controllers: [ScheduleController],
  providers: [KnexService, WbService, GooglesheetService, ScheduleService],
  
})
export class SchedulerModule { }
