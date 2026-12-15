import { Field, Float, InputType, Int } from '@nestjs/graphql';
import { Transform } from 'class-transformer';
import { IsInt, IsNotEmpty, IsNumber, IsString, MaxLength, Min } from 'class-validator';

@InputType()
export class CreateProductInput {
  @Field()
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString()
  @IsNotEmpty({ message: 'El nombre es obligatorio' })
  @MaxLength(100, { message: 'El nombre no puede superar los 100 caracteres' })
  name: string;

  @Field(() => Float)
  @IsNumber({ maxDecimalPlaces: 2 }, { message: 'El precio debe tener como máximo 2 decimales' })
  @Min(0, { message: 'El precio no puede ser negativo' })
  price: number;

  @Field(() => Int)
  @IsInt()
  @Min(0, { message: 'El stock no puede ser menor que cero' })
  stock: number;
}
