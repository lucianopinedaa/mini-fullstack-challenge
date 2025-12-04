import { Body, Controller, Get, Post, Query } from '@nestjs/common';
import { CreateProductionOrderDto } from './dto/create-production-order.dto';
import { ProductionOrdersService } from './production-orders.service';
import { ProductionOrderStatus } from './production-order.types';

@Controller('api/production-orders')
export class ProductionOrdersController {
  constructor(private readonly service: ProductionOrdersService) {}

  @Post()
  create(@Body() dto: CreateProductionOrderDto) {
    const order = this.service.create(dto);
    return order; // Nest devolverá 201 por defecto con POST
  }

  @Get()
  findAll(@Query('status') status?: string) {
    return this.service.findAll(status as any);
  }
  
}
