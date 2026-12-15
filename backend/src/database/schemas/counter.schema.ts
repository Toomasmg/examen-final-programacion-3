import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

/** Contador por colección para generar ids numéricos autoincrementales. */
@Schema({ versionKey: false })
export class Counter {
  @Prop({ type: String, required: true })
  _id: string;

  @Prop({ required: true, default: 0 })
  seq: number;
}

export const CounterSchema = SchemaFactory.createForClass(Counter);
