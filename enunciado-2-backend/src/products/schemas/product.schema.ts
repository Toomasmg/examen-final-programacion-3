import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

/** Forma en que el producto se guarda en MongoDB (colección `products`). */
@Schema({ collection: 'products', timestamps: true, versionKey: false })
export class ProductDocument {
  @Prop({ required: true, unique: true, index: true })
  id: number;

  @Prop({ required: true, trim: true })
  name: string;

  @Prop({ required: true, min: 0 })
  price: number;

  @Prop({ required: true, min: 0 })
  stock: number;
}

export const ProductSchema = SchemaFactory.createForClass(ProductDocument);
