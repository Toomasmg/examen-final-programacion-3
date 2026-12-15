import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { SequenceService } from '../../database/sequence.service.js';
import { Product } from '../entities/product.entity.js';
import { ProductDocument } from '../schemas/product.schema.js';
import { NewProduct, ProductFilter, ProductsRepository } from './products.repository.js';

const PRODUCT_SEQUENCE = 'products';
const PUBLIC_FIELDS = { _id: 0, id: 1, name: 1, price: 1, stock: 1 } as const;

const escapeRegex = (text: string): string => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** Implementación del repositorio sobre MongoDB con Mongoose. */
@Injectable()
export class MongoProductsRepository extends ProductsRepository {
  constructor(
    @InjectModel(ProductDocument.name) private readonly productModel: Model<ProductDocument>,
    private readonly sequence: SequenceService,
  ) {
    super();
  }

  findAll(filter: ProductFilter = {}): Promise<Product[]> {
    const query = filter.name ? { name: { $regex: escapeRegex(filter.name), $options: 'i' } } : {};

    return this.productModel.find(query, PUBLIC_FIELDS).sort({ id: 1 }).lean<Product[]>().exec();
  }

  findById(id: number): Promise<Product | null> {
    return this.productModel.findOne({ id }, PUBLIC_FIELDS).lean<Product>().exec();
  }

  async create(product: NewProduct): Promise<Product> {
    const id = await this.sequence.next(PRODUCT_SEQUENCE);
    await this.productModel.create({ id, ...product });

    return { id, ...product };
  }

  updateStock(id: number, stock: number): Promise<Product | null> {
    return this.productModel
      .findOneAndUpdate(
        { id },
        { $set: { stock } },
        { new: true, runValidators: true, projection: PUBLIC_FIELDS },
      )
      .lean<Product>()
      .exec();
  }
}
