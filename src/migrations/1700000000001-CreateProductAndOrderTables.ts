import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateProductAndOrderTables1700000000001 implements MigrationInterface {
  name = 'CreateProductAndOrderTables1700000000001'

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`CREATE TABLE IF NOT EXISTS "product" (
      "id" SERIAL PRIMARY KEY,
      "name" varchar NOT NULL,
      "description" varchar NOT NULL,
      "price" double precision NOT NULL,
      "imageUrl" varchar NOT NULL DEFAULT 'https://via.placeholder.com/150',
      "stock" integer NOT NULL DEFAULT 0,
      "category" varchar NOT NULL DEFAULT 'Uncategorized'
    )`);

    await queryRunner.query(`CREATE TABLE IF NOT EXISTS "order" (
      "id" SERIAL PRIMARY KEY,
      "customerId" integer NOT NULL,
      "productIds" integer[] NOT NULL,
      "subtotal" double precision NOT NULL DEFAULT 0,
      "discount" double precision NOT NULL DEFAULT 0,
      "tax" double precision NOT NULL DEFAULT 0,
      "total" double precision NOT NULL DEFAULT 0,
      "couponCode" varchar NULL,
      "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
      "status" varchar NOT NULL DEFAULT 'Completed'
    )`);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query('DROP TABLE IF EXISTS "order"');
    await queryRunner.query('DROP TABLE IF EXISTS "product"');
  }
}
