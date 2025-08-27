import { Knex } from 'knex';

export async function up(knex: Knex): Promise<void> {
  await knex.schema.alterTable('warehouse_rates', (table) => {
    table.unique(['warehouseName', 'geoName', 'date'], 'warehouse_rates_unique');
  });
}

export async function down(knex: Knex): Promise<void> {
  await knex.schema.alterTable('warehouse_rates', (table) => {
    table.dropUnique(['warehouseName', 'geoName', 'date'], 'warehouse_rates_unique');
  });
}