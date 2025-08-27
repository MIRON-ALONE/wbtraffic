import type { Knex } from "knex";

export async function up(knex: Knex): Promise<void> {
  await knex.schema.alterTable("warehouse_rates", (table) => {
    table.decimal("boxDeliveryBase", 10, 2).nullable().alter();
    table.integer("boxDeliveryCoefExpr").nullable().alter();
    table.decimal("boxDeliveryLiter", 10, 2).nullable().alter();
    table.decimal("boxDeliveryMarketplaceBase", 10, 2).nullable().alter();
    table.integer("boxDeliveryMarketplaceCoefExpr").nullable().alter();
    table.decimal("boxDeliveryMarketplaceLiter", 10, 2).nullable().alter();
    table.decimal("boxStorageBase", 10, 2).nullable().alter();
    table.integer("boxStorageCoefExpr").nullable().alter();
    table.decimal("boxStorageLiter", 10, 2).nullable().alter();
  });
}

export async function down(knex: Knex): Promise<void> {
  await knex.schema.alterTable("warehouse_rates", (table) => {
    table.decimal("boxDeliveryBase", 10, 2).notNullable().alter();
    table.integer("boxDeliveryCoefExpr").notNullable().alter();
    table.decimal("boxDeliveryLiter", 10, 2).notNullable().alter();
    table.decimal("boxDeliveryMarketplaceBase", 10, 2).notNullable().alter();
    table.integer("boxDeliveryMarketplaceCoefExpr").notNullable().alter();
    table.decimal("boxDeliveryMarketplaceLiter", 10, 2).notNullable().alter();
    table.decimal("boxStorageBase", 10, 2).notNullable().alter();
    table.integer("boxStorageCoefExpr").notNullable().alter();
    table.decimal("boxStorageLiter", 10, 2).notNullable().alter();
  });
}

