import { Injectable } from '@nestjs/common';
import { v4 as uuid } from 'uuid';
import { CreateProductionOrderDto } from './dto/create-production-order.dto';
import { ProductionOrder, ProductionOrderStatus } from './production-order.types';

@Injectable()
export class ProductionOrdersService {
  private orders: ProductionOrder[] = [];

  create(dto: CreateProductionOrderDto): ProductionOrder {
    const now = new Date().toISOString();

    const order: ProductionOrder = {
      id: uuid(),
      reference: dto.reference,
      product: dto.product,
      quantity: dto.quantity,
      dueDate: dto.dueDate,
      status: 'planned',
      createdAt: now,
    };

    this.orders.push(order);
    return order;
  }

  findAll(status?: ProductionOrderStatus): ProductionOrder[] {
    if (!status) return this.orders;
    return this.orders.filter((o) => o.status === status);
  }

  clear() {
    // útil para tests
    this.orders = [];
  }
}
