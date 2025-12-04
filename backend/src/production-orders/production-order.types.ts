export type ProductionOrderStatus =
  | 'planned'
  | 'scheduled'
  | 'in_progress'
  | 'completed';

export interface ProductionOrder {
  id: string;          // UUID
  reference: string;
  product: string;
  quantity: number;    // positive integer
  dueDate: string;     // ISO date
  status: ProductionOrderStatus;
  createdAt: string;   // ISO date
}
