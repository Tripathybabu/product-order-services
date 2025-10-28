import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class Product {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  description: string;

  @Column()
  price: number;

  @Column({ default: 'https://via.placeholder.com/150' })
  imageUrl: string;

  @Column({ type: 'int', default: 0 })
  stock: number;

  @Column({ default: 'Uncategorized' })
  category: string;
}
