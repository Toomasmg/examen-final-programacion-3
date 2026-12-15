import { Args, Float, Int, Mutation, Parent, Query, ResolveField, Resolver } from '@nestjs/graphql';
import { DiscountPolicy } from './discounts/discount-policy.enum.js';
import { DiscountService } from './discounts/discount.service.js';
import { CreateProductInput } from './dto/create-product.input.js';
import { UpdateStockInput } from './dto/update-stock.input.js';
import { Product } from './entities/product.entity.js';
import { ProductsService } from './products.service.js';

/** Capa GraphQL: recibe las operaciones y delega en el service. */
@Resolver(() => Product)
export class ProductsResolver {
  constructor(
    private readonly productsService: ProductsService,
    private readonly discountService: DiscountService,
  ) {}

  @Query(() => [Product], {
    name: 'products',
    description: 'Lista los productos, opcionalmente filtrados por nombre',
  })
  findAll(@Args('search', { nullable: true }) search?: string): Promise<Product[]> {
    return this.productsService.findAll(search);
  }

  @Query(() => Product, { name: 'product' })
  findOne(@Args('id', { type: () => Int }) id: number): Promise<Product> {
    return this.productsService.findOne(id);
  }

  @Mutation(() => Product)
  createProduct(@Args('input') input: CreateProductInput): Promise<Product> {
    return this.productsService.create(input);
  }

  @Mutation(() => Product)
  updateStock(@Args('input') input: UpdateStockInput): Promise<Product> {
    return this.productsService.updateStock(input);
  }

  @ResolveField(() => Boolean, { description: 'true si hay al menos una unidad' })
  inStock(@Parent() product: Product): boolean {
    return product.stock > 0;
  }

  @ResolveField(() => Float, { description: 'Precio con la política de descuento aplicada' })
  finalPrice(
    @Parent() product: Product,
    @Args('discount', { type: () => DiscountPolicy, defaultValue: DiscountPolicy.NONE })
    discount: DiscountPolicy,
  ): number {
    return this.discountService.apply(product.price, discount);
  }
}
