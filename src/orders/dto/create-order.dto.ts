import { IsArray, ArrayNotEmpty, IsInt, Min, IsOptional, IsString, IsNumber, Max, ArrayMinSize } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateOrderDto {
  @IsArray()
  @ArrayNotEmpty()
  @ArrayMinSize(1)
  @Type(() => Number)
  @IsInt({ each: true })
  @Min(1, { each: true })
  productIds: number[];

  @Type(() => Number)
  @IsInt()
  @Min(1)
  customerId: number;

  @IsOptional()
  @IsString()
  couponCode?: string | null;

  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(0)
  discount?: number;

  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(0)
  @Max(100)
  taxPct?: number;
}
