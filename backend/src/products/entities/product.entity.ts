import { Field, Float, Int, ObjectType } from '@nestjs/graphql';

/** Tipo GraphQL del producto: es lo que la API expone al frontend. */
@ObjectType()
export class Product {
  @Field(() => Int)
  id: number;

  @Field()
  name: string;

  @Field(() => Float)
  price: number;

  @Field(() => Int)
  stock: number;
}
