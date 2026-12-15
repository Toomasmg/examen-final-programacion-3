import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateProductInput } from './dto/create-product.input.js';
import { UpdateStockInput } from './dto/update-stock.input.js';
import { Product } from './entities/product.entity.js';
import { ProductsRepository } from './repositories/products.repository.js';

/** Lógica de negocio de productos. No conoce MongoDB: usa el repositorio. */
@Injectable()
export class ProductsService {
  constructor(private readonly productsRepository: ProductsRepository) {}

  findAll(search?: string): Promise<Product[]> {
    const name = search?.trim();
    return this.productsRepository.findAll(name ? { name } : {});
  }

  async findOne(id: number): Promise<Product> {
    const product = await this.productsRepository.findById(id);
    if (!product) throw new NotFoundException(`No existe el producto con id ${id}`);

    return product;
  }

  async create(input: CreateProductInput): Promise<Product> {
    assertNotNegative(input.price, 'El precio no puede ser negativo');
    assertNotNegative(input.stock, 'El stock no puede ser menor que cero');

    return this.productsRepository.create({ name: input.name, price: input.price, stock: input.stock });
  }

  async updateStock({ id, stock }: UpdateStockInput): Promise<Product> {
    assertNotNegative(stock, 'El stock no puede ser menor que cero');

    const product = await this.productsRepository.updateStock(id, stock);
    if (!product) throw new NotFoundException(`No existe el producto con id ${id}`);

    return product;
  }
}

/**
 * Regla de negocio repetida a propósito: los DTO validan la entrada GraphQL,
 * pero el service también la protege si se lo usa desde otro lugar.
 */
function assertNotNegative(value: number, message: string): void {
  if (value < 0) throw new BadRequestException(message);
}
