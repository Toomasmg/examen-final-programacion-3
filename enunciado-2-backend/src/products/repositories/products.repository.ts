import { Product } from '../entities/product.entity.js';

export type NewProduct = Omit<Product, 'id'>;

export interface ProductFilter {
  name?: string;
}

/**
 * Patrón Repository: contrato de acceso a datos.
 * El service depende de esta abstracción y no de MongoDB, por eso se puede
 * cambiar la base de datos (o usar un repositorio en memoria en los tests)
 * sin tocar la lógica de negocio.
 *
 * Es una clase abstracta y no una interface porque las interfaces de
 * TypeScript desaparecen al compilar y Nest necesita un token para inyectarla.
 */
export abstract class ProductsRepository {
  abstract findAll(filter?: ProductFilter): Promise<Product[]>;
  abstract findById(id: number): Promise<Product | null>;
  abstract create(product: NewProduct): Promise<Product>;
  abstract updateStock(id: number, stock: number): Promise<Product | null>;
}
