import { Controller, Post } from '@nestjs/common';
import { ScheduleService } from './schedule.service';

@Controller('schedule')
export class ScheduleController {
    constructor(
    private readonly scheduleService: ScheduleService,
    ) {}

    @Post('test-scheduleService')
    async testScheduleService() {
        await this.scheduleService.handleCron();
        return { message: 'Schedule service executed successfully' };
    }
}
