import { Injectable, Inject, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ClientProxy } from '@nestjs/microservices';
import { Order } from './order.entity';
import { ProductsService } from '../products/products.service';
import { CreateOrderDto } from './dto/create-order.dto';

@Injectable()
export class OrdersService {
  constructor(
    @InjectRepository(Order)
    private ordersRepository: Repository<Order>,
    private productsService: ProductsService,
    @Inject('ORDER_SERVICE') private client: ClientProxy,
  ) {}

  async create(payload: CreateOrderDto): Promise<Order> {
    // productIds may contain repeats to indicate quantity
    const productIds: number[] = Array.isArray(payload.productIds) ? payload.productIds.map(Number) : [];
    const customerId: number = Number(payload.customerId);
    const couponCode: string | null = payload.couponCode ? String(payload.couponCode).toUpperCase() : null;
    const clientDiscount: number = typeof payload.discount === 'number' ? payload.discount : 0;
    const taxPct: number = typeof payload.taxPct === 'number' ? payload.taxPct : 0;

    // Build quantity map
    const qtyById = new Map<number, number>();
    for (const id of productIds) {
      qtyById.set(id, (qtyById.get(id) || 0) + 1);
    }

    // Fetch all products and compute subtotal respecting quantities
    const products = await this.productsService.findAll();
    let subtotal = 0;
    for (const p of products) {
      const qty = qtyById.get(p.id) || 0;
      if (qty > 0) subtotal += p.price * qty;
    }

    // Compute discount (server-side trusted calculation)
    let discount = 0;
    if (couponCode === 'SAVE10') discount = subtotal * 0.10;
    else if (couponCode === 'SAVE20') discount = subtotal * 0.20;
    else if (couponCode === 'FLAT50') discount = 50;
    else if (clientDiscount > 0) discount = clientDiscount; // optional, if you want to accept client-provided amount

    if (discount > subtotal) discount = subtotal; // clamp

    // Compute tax on (subtotal - discount)
    const taxable = Math.max(0, subtotal - discount);
    const tax = Math.max(0, taxable * (Math.max(0, taxPct) / 100));

    const total = taxable + tax;

    const order: Partial<Order> = {
      customerId,
      productIds,
      subtotal: Number(subtotal.toFixed(2)),
      discount: Number(discount.toFixed(2)),
      tax: Number(tax.toFixed(2)),
      total: Number(total.toFixed(2)),
      couponCode,
      status: 'Completed',
    };

    const newOrder = await this.ordersRepository.save(order as Order);
    this.client.emit('order_created', newOrder);
    return newOrder;
  }

  async findAll(): Promise<Order[]> {
    return this.ordersRepository.find();
  }

  async findOne(id: number): Promise<Order> {
    const order = await this.ordersRepository.findOneBy({ id });
    if (!order) {
      throw new NotFoundException(`Order #${id} not found`);
    }
    return order;
  }

  async findAllForCustomer(customerId: number): Promise<Order[]> {
    return this.ordersRepository.find({ where: { customerId } });
  }
}
