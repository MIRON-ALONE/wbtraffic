import { Inject, Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Knex } from 'knex';

@Injectable()
export class KnexService {
  constructor(
    @Inject('KNEX_CONNECTION') private readonly knex: Knex,
    private readonly configService: ConfigService,
  ) { }

  async saveWarehouses(jsonData: any) {
    const warehouses = jsonData.response.data.warehouseList.map((w: any) => ({
      geoName: w.geoName,
      warehouseName: w.warehouseName,
      date: new Date(),
      boxDeliveryBase: w.boxDeliveryBase === '-' ? null : parseFloat(w.boxDeliveryBase.replace(',', '.')),
      boxDeliveryCoefExpr: w.boxDeliveryCoefExpr === '-' ? null : parseInt(w.boxDeliveryCoefExpr),
      boxDeliveryLiter: w.boxDeliveryLiter === '-' ? null : parseFloat(w.boxDeliveryLiter.replace(',', '.')),
      boxDeliveryMarketplaceBase: w.boxDeliveryMarketplaceBase === '-' ? null : parseFloat(w.boxDeliveryMarketplaceBase.replace(',', '.')),
      boxDeliveryMarketplaceCoefExpr: w.boxDeliveryMarketplaceCoefExpr === '-' ? null : parseInt(w.boxDeliveryMarketplaceCoefExpr),
      boxDeliveryMarketplaceLiter: w.boxDeliveryMarketplaceLiter === '-' ? null : parseFloat(w.boxDeliveryMarketplaceLiter.replace(',', '.')),
      boxStorageBase: w.boxStorageBase === '-' ? null : parseFloat(w.boxStorageBase.replace(',', '.')),
      boxStorageCoefExpr: w.boxStorageCoefExpr === '-' ? null : parseInt(w.boxStorageCoefExpr),
      boxStorageLiter: w.boxStorageLiter === '-' ? null : parseFloat(w.boxStorageLiter.replace(',', '.')),
    }));

      await this.knex('warehouse_rates')
    .insert(warehouses)
    .onConflict(['warehouseName', 'geoName', 'date'])
    .merge();
  }

  async getWarehouses(): Promise<any[]> {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0'); 
    const dd = String(today.getDate()).padStart(2, '0');
    const todayStr = `${yyyy}-${mm}-${dd}`;
    console.log('date:', todayStr); 

    return this.knex('warehouse_rates')
      .select('*')
      .where('date', todayStr)
      .orderBy('boxDeliveryCoefExpr', 'asc');
  }
}
