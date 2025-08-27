import { Knex } from 'knex';

export async function up(knex: Knex): Promise<void> {
  // 1. Удаляем дубликаты, оставляя только первую запись
  await knex.raw(`
    DELETE FROM warehouse_rates
    WHERE ctid IN (
      SELECT ctid FROM (
        SELECT ctid,
               ROW_NUMBER() OVER(
                 PARTITION BY "warehouseName", "geoName", "date"
                 ORDER BY "date"
               ) AS rn
        FROM warehouse_rates
      ) t
      WHERE t.rn > 1
    )
  `);

  // 2. Создаём уникальный индекс
  await knex.schema.alterTable('warehouse_rates', (table) => {
    table.unique(['warehouseName', 'geoName', 'date'], 'warehouse_rates_unique_idx');
  });
}

export async function down(knex: Knex): Promise<void> {
  // Удаляем уникальный индекс при откате
  await knex.schema.alterTable('warehouse_rates', (table) => {
    table.dropUnique(['warehouseName', 'geoName', 'date'], 'warehouse_rates_unique_idx');
  });
}
