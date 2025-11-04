import { MigrationInterface, QueryRunner } from "typeorm";

export class SeedProducts1700000000002 implements MigrationInterface {
 name = 'SeedProducts1700000000002'

 public async up(queryRunner: QueryRunner): Promise<void> {
  // Using different image services and sizes for variety
  await queryRunner.query(`INSERT INTO "product" (name, description, price, "imageUrl", stock, category) VALUES
   ('Laptop', 'Powerful laptop', 1200, 'https://picsum.photos/seed/laptop/300/200', 10, 'Electronics'),
   ('Headphones', 'Noise-cancelling headphones', 200, 'https://picsum.photos/seed/headphones/300/200', 50, 'Electronics'),
   ('Coffee Mug', 'Ceramic mug', 15, 'https://placehold.co/300x200/B0E0E6/000000?text=Coffee+Mug', 100, 'Home'),
   ('Notebook', 'A5 notebook', 5, 'https://placehold.co/300x200/90EE90/000000?text=Notebook', 200, 'Stationery')
  `);
 }

 public async down(queryRunner: QueryRunner): Promise<void> {
  await queryRunner.query(`DELETE FROM "product" WHERE name IN ('Laptop','Headphones','Coffee Mug','Notebook')`);
 }
}