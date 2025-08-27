import { Injectable } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { google, sheets_v4 } from 'googleapis';
import * as path from 'path';


@Injectable()
export class GooglesheetService {
    private sheets: sheets_v4.Sheets;

    constructor() {
        const auth = new google.auth.GoogleAuth({
            keyFile: path.resolve('key.json'),
            scopes: ['https://www.googleapis.com/auth/spreadsheets'],
        });
        this.sheets = google.sheets({ version: 'v4', auth });
    }

    async readSheet(spreadsheetId: string, range: string) {
        const res = await this.sheets.spreadsheets.values.get({
            spreadsheetId,
            range,
        });
        return res.data.values;
    }

    async updateSheet(spreadsheetId: string, range: string, values: any[][]) {
        await this.sheets.spreadsheets.values.update({
            spreadsheetId,
            range,
            valueInputOption: 'RAW',
            requestBody: { values },
        });
    }

    async updateWarehouseData(spreadsheetId: string, data: any[]) {
        const sorted = data.sort(
            (a, b) => (a.boxDeliveryCoefExpr || 0) - (b.boxDeliveryCoefExpr || 0)
        );

        const headers = [
            'warehouseName',
            'geoName',
            'boxDeliveryBase',
            'boxDeliveryCoefExpr',
            'boxDeliveryLiter',
            'boxDeliveryMarketplaceBase',
            'boxDeliveryMarketplaceCoefExpr',
            'boxDeliveryMarketplaceLiter',
            'boxStorageBase',
            'boxStorageCoefExpr',
            'boxStorageLiter',
            'dtNextBox',
            'dtTillMax',
        ];

        const values = sorted.map((w) => [
            w.warehouseName,
            w.geoName,
            w.boxDeliveryBase,
            w.boxDeliveryCoefExpr,
            w.boxDeliveryLiter,
            w.boxDeliveryMarketplaceBase,
            w.boxDeliveryMarketplaceCoefExpr,
            w.boxDeliveryMarketplaceLiter,
            w.boxStorageBase,
            w.boxStorageCoefExpr,
            w.boxStorageLiter,
            w.dtNextBox,
            w.dtTillMax,
        ]);

        const allValues = [headers, ...values];


        await this.sheets.spreadsheets.values.update({
            spreadsheetId,
            range: `stocks_coefs!A1:M${values.length + 1}`,
            valueInputOption: 'RAW',
            requestBody: { values: allValues },
        });
    }
}

