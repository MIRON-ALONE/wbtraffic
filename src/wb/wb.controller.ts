import { Controller, Get, Post } from '@nestjs/common';
import { WbService } from './wb.service';
import { KnexService } from 'src/knex/knex.service';
import { ApiResponse } from '@nestjs/swagger';

@Controller('wb')
export class WbController {
    constructor(
        private readonly wbService: WbService,
        private readonly knexService: KnexService,
    ) {}

    @Get('tariffs')
    async getTariffs() {
        return this.wbService.getTariffs();
    }

    @Post('save-warehouses-to-knox-database')
    async saveData() {
        const data = await this.wbService.getTariffs();
        await this.knexService.saveWarehouses(data);
        return ApiResponse({ status: 201, description: 'Data saved successfully' });
    }
}
