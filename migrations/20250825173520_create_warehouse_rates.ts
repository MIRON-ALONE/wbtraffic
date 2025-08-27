import type { Knex } from "knex";


export async function up(knex: Knex): Promise<void> {
    await knex.schema.createTable("warehouse_rates", (table) => {
    table.increments("id").primary();
    table.string("warehouseName").notNullable();
    table.string("geoName").notNullable();
    table.date("date").notNullable(); // для dtNextBox

    table.decimal("boxDeliveryBase", 10, 2).notNullable();
    table.integer("boxDeliveryCoefExpr").notNullable();
    table.decimal("boxDeliveryLiter", 10, 2).notNullable();

    table.decimal("boxDeliveryMarketplaceBase", 10, 2).notNullable();
    table.integer("boxDeliveryMarketplaceCoefExpr").notNullable();
    table.decimal("boxDeliveryMarketplaceLiter", 10, 2).notNullable();

    table.decimal("boxStorageBase", 10, 2).notNullable();
    table.integer("boxStorageCoefExpr").notNullable();
    table.decimal("boxStorageLiter", 10, 2).notNullable();

    table.timestamp("created_at").defaultTo(knex.fn.now());
    table.timestamp("updated_at").defaultTo(knex.fn.now());

    table.unique(["warehouseName", "date"]); // чтобы один склад на один день был уникальным
  });
}



export async function down(knex: Knex): Promise<void> {
    await knex.schema.dropTableIfExists("warehouse_rates");
}

