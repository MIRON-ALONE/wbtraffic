import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import axios from 'axios';
import * as dayjs from 'dayjs';

@Injectable()
export class WbService {

    constructor(private readonly configService: ConfigService) {}
    private readonly apiUrl = 'https://common-api.wildberries.ru/api/v1/tariffs/box';

    async getTariffs() {
        const token = this.configService.get('WB_TOKEN');
        const today = dayjs().format('YYYY-MM-DD');
        const response = await axios.get(`${this.apiUrl}?date=${today}`, {
            headers: {
                Authorization: "Bearer " + token,
                'Content-Type': 'application/json',
            },
        });
        return response.data;
    }
}
