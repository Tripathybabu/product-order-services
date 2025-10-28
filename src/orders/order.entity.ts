import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn } from 'typeorm';

@Entity()
export class Order {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  customerId: number;

  @Column('int', { array: true })
  productIds: number[];

  @Column({ type: 'float', default: 0 })
  subtotal: number;

  @Column({ type: 'float', default: 0 })
  discount: number;

  @Column({ type: 'float', default: 0 })
  tax: number;

  @Column({ type: 'float', default: 0 })
  total: number;

  @Column({ type: 'varchar', nullable: true })
  couponCode?: string | null;

  @CreateDateColumn()
  createdAt: Date;

  @Column({ default: 'Completed' })
  status: string;
}
