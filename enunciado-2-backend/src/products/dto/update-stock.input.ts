import { Field, InputType, Int } from '@nestjs/graphql';
import { IsInt, Min } from 'class-validator';

@InputType()
export class UpdateStockInput {
  @Field(() => Int)
  @IsInt()
  @Min(1)
  id: number;

  @Field(() => Int, { description: 'Nuevo stock disponible' })
  @IsInt()
  @Min(0, { message: 'El stock no puede ser menor que cero' })
  stock: number;
}
