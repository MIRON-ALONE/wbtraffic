import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { WbModule } from './wb/wb.module';
import { ConfigModule } from '@nestjs/config';
import { KnexModule } from './knex/knex.module';
import { GooglesheetService } from './googlesheet/googlesheet.service';
import { GooglesheetModule } from './googlesheet/googlesheet.module';
import { ScheduleService } from './schedule/schedule.service';
import { SchedulerModule } from './schedule/schedule.module';
import { ScheduleModule } from '@nestjs/schedule'
import { WbService } from './wb/wb.service';


@Module({
  imports: [
    KnexModule, 
    WbModule, 
    ConfigModule.forRoot({
    isGlobal: true,
  }), 
  GooglesheetModule, 
  ScheduleModule.forRoot(),
  SchedulerModule,
],
  controllers: [AppController],
  providers: [AppService, GooglesheetService, ScheduleService, WbService],
})
export class AppModule {}
