import { BadRequestException, NotFoundException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { ProductsService } from './products.service.js';
import { InMemoryProductsRepository } from './repositories/in-memory-products.repository.js';
import { ProductsRepository } from './repositories/products.repository.js';

describe('ProductsService', () => {
  let service: ProductsService;

  beforeEach(async () => {
    // Gracias al patrón Repository, el service se prueba sin MongoDB.
    const module: TestingModule = await Test.createTestingModule({
      providers: [ProductsService, { provide: ProductsRepository, useClass: InMemoryProductsRepository }],
    }).compile();

    service = module.get(ProductsService);
  });

  it('registra un producto y lo devuelve con id numérico', async () => {
    const product = await service.create({ name: 'Yerba', price: 3500, stock: 10 });

    expect(product).toEqual({ id: 1, name: 'Yerba', price: 3500, stock: 10 });
    await expect(service.findOne(1)).resolves.toEqual(product);
  });

  it('lista todos los productos y filtra por nombre sin distinguir mayúsculas', async () => {
    await service.create({ name: 'Yerba', price: 3500, stock: 10 });
    await service.create({ name: 'Azúcar', price: 1200, stock: 0 });

    await expect(service.findAll()).resolves.toHaveLength(2);
    await expect(service.findAll('yer')).resolves.toEqual([expect.objectContaining({ name: 'Yerba' })]);
  });

  it('actualiza el stock', async () => {
    await service.create({ name: 'Yerba', price: 3500, stock: 10 });

    await expect(service.updateStock({ id: 1, stock: 0 })).resolves.toMatchObject({ stock: 0 });
  });

  it('rechaza precio negativo y stock menor que cero', async () => {
    await expect(service.create({ name: 'X', price: -1, stock: 1 })).rejects.toThrow(BadRequestException);
    await expect(service.create({ name: 'X', price: 1, stock: -1 })).rejects.toThrow(BadRequestException);
    await expect(service.updateStock({ id: 1, stock: -5 })).rejects.toThrow(BadRequestException);
  });

  it('informa cuando el producto no existe', async () => {
    await expect(service.findOne(99)).rejects.toThrow(NotFoundException);
    await expect(service.updateStock({ id: 99, stock: 1 })).rejects.toThrow(NotFoundException);
  });
});
