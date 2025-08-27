import { Injectable } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { GooglesheetService } from 'src/googlesheet/googlesheet.service';
import { KnexService } from 'src/knex/knex.service';
import { WbService } from 'src/wb/wb.service';

@Injectable()
export class ScheduleService {
     constructor(
    private readonly wbService: WbService,
    private readonly knexService: KnexService,
    private readonly googlesheetsService: GooglesheetService,
  ) {}
s
  @Cron(CronExpression.EVERY_HOUR) // каждый час -- тест каждые 2 минуты: CronExpression.EVERY_2_MINUTES
  async handleCron() {
    const getWbTarrifs = await this.wbService.getTariffs();
    console.log('Tariffs fetched from WB: ', getWbTarrifs);
    await this.knexService.saveWarehouses(getWbTarrifs);
    console.log('Tariffs saved to database');
    const data = await this.knexService.getWarehouses();
        console.log('Tariffs fetched from database: ', data);
    await this.googlesheetsService.updateWarehouseData(
      '1X4_SZs_aIpHnchY3bK-wAxiIbGHdOefOq0b9BmQfIDU',
      data,
    );
    console.log('Google Sheet auto-updated successfully');
  }
}
