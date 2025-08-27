import { Controller, Get, Post } from '@nestjs/common';
import { GooglesheetService } from './googlesheet.service';
import { KnexService } from 'src/knex/knex.service';
import { WbService } from 'src/wb/wb.service';

@Controller('googlesheet')
export class GooglesheetController {
    constructor(
        private readonly googlesheetsService: GooglesheetService,
        private readonly knexService: KnexService,
        private readonly wbService: WbService,
    ) { }

    //auth test
    @Get('read')
    async read() {
        return this.googlesheetsService.readSheet('1X4_SZs_aIpHnchY3bK-wAxiIbGHdOefOq0b9BmQfIDU', 'stocks_coefs!A1:E10');
    }
     
    //test
    @Post('update-data-in-google-sheet')
    async updateData() {
        const data = await this.knexService.getWarehouses();
        await this.googlesheetsService.updateWarehouseData('1X4_SZs_aIpHnchY3bK-wAxiIbGHdOefOq0b9BmQfIDU', data);
        return { message: 'Google Sheet updated successfully' };
    }

    @Post('auto-update-data-in-google-sheet')
    async autoUpdateData() {
        const getWbTarrifs = await this.wbService.getTariffs();
        await this.knexService.saveWarehouses(getWbTarrifs);
        const data = await this.knexService.getWarehouses();
        await this.googlesheetsService.updateWarehouseData('1X4_SZs_aIpHnchY3bK-wAxiIbGHdOefOq0b9BmQfIDU', data);
        return { message: 'Google Sheet auto-updated successfully' };
    }
}
