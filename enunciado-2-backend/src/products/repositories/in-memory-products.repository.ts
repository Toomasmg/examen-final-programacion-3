import { Product } from '../entities/product.entity.js';
import { NewProduct, ProductFilter, ProductsRepository } from './products.repository.js';

/** Implementación en memoria: sirve para tests sin levantar MongoDB. */
export class InMemoryProductsRepository extends ProductsRepository {
  private products: Product[] = [];
  private lastId = 0;

  async findAll(filter: ProductFilter = {}): Promise<Product[]> {
    const name = filter.name?.toLowerCase();
    return this.products.filter((product) => !name || product.name.toLowerCase().includes(name));
  }

  async findById(id: number): Promise<Product | null> {
    return this.products.find((product) => product.id === id) ?? null;
  }

  async create(data: NewProduct): Promise<Product> {
    const product = { id: ++this.lastId, ...data };
    this.products.push(product);
    return product;
  }

  async updateStock(id: number, stock: number): Promise<Product | null> {
    const product = this.products.find((item) => item.id === id);
    if (!product) return null;

    product.stock = stock;
    return product;
  }
}
