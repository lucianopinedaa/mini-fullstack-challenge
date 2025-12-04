import { IsDateString, IsInt, IsNotEmpty, IsPositive, IsString } from 'class-validator';

export class CreateProductionOrderDto {
  @IsString()
  @IsNotEmpty()
  reference: string;

  @IsString()
  @IsNotEmpty()
  product: string;

  @IsInt()
  @IsPositive()
  quantity: number;

  @IsDateString()
  dueDate: string;
}
