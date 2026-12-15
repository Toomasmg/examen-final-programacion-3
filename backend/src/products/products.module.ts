import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { DatabaseModule } from '../database/database.module.js';
import { DiscountPolicy } from './discounts/discount-policy.enum.js';
import { DiscountService } from './discounts/discount.service.js';
import {
  DISCOUNT_STRATEGIES,
  NoDiscountStrategy,
  PercentageDiscountStrategy,
} from './discounts/discount.strategy.js';
import { ProductsResolver } from './products.resolver.js';
import { ProductsService } from './products.service.js';
import { MongoProductsRepository } from './repositories/mongo-products.repository.js';
import { ProductsRepository } from './repositories/products.repository.js';
import { ProductDocument, ProductSchema } from './schemas/product.schema.js';

@Module({
  imports: [
    DatabaseModule,
    MongooseModule.forFeature([{ name: ProductDocument.name, schema: ProductSchema }]),
  ],
  providers: [
    ProductsResolver,
    ProductsService,
    DiscountService,
    // Repository: quien pida ProductsRepository recibe la implementación de Mongo.
    { provide: ProductsRepository, useClass: MongoProductsRepository },
    // Strategy: para sumar una política nueva alcanza con agregarla a esta lista.
    {
      provide: DISCOUNT_STRATEGIES,
      useValue: [
        new NoDiscountStrategy(),
        new PercentageDiscountStrategy(DiscountPolicy.TEN_PERCENT, 10),
        new PercentageDiscountStrategy(DiscountPolicy.TWENTY_PERCENT, 20),
      ],
    },
  ],
})
export class ProductsModule {}
