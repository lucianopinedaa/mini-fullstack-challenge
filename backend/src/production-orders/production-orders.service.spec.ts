import { Test, TestingModule } from '@nestjs/testing';
import { ProductionOrdersService } from './production-orders.service';

describe('ProductionOrdersService', () => {
  let service: ProductionOrdersService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ProductionOrdersService],
    }).compile();

    service = module.get<ProductionOrdersService>(ProductionOrdersService);
    service.clear();
  });

  it('should create and list an order', () => {
    const created = service.create({
      reference: 'REF-001',
      product: 'Test product',
      quantity: 5,
      dueDate: new Date().toISOString(),
    });

    const list = service.findAll();

    expect(list).toHaveLength(1);
    expect(list[0]).toEqual(created);
  });
});
