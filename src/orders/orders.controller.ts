import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { Order } from './order.entity';

@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Post()
  create(@Body() body: any): Promise<Order> {
    return this.ordersService.create(body);
  }

  @Get()
  findAll(): Promise<Order[]> {
    return this.ordersService.findAll();
  }

  // IMPORTANT: declare static segment route before the dynamic ':id' route
  @Get('customer/:customerId')
  findAllForCustomer(@Param('customerId') customerId: string): Promise<Order[]> {
    return this.ordersService.findAllForCustomer(+customerId);
  }

  @Get(':id')
  findOne(@Param('id') id: string): Promise<Order> {
    return this.ordersService.findOne(+id);
  }
}
