import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Counter } from './schemas/counter.schema.js';

/**
 * MongoDB usa ObjectId, pero el modelo del examen pide `id: number`.
 * Este servicio entrega el siguiente número de forma atómica ($inc),
 * así dos altas simultáneas nunca reciben el mismo id.
 */
@Injectable()
export class SequenceService {
  constructor(@InjectModel(Counter.name) private readonly counterModel: Model<Counter>) {}

  async next(name: string): Promise<number> {
    const counter = await this.counterModel
      .findOneAndUpdate({ _id: name }, { $inc: { seq: 1 } }, { upsert: true, new: true })
      .lean()
      .exec();

    return counter.seq;
  }
}
