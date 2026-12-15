import { INestApplication, ValidationPipe } from '@nestjs/common';
import { getConnectionToken } from '@nestjs/mongoose';
import { Test, TestingModule } from '@nestjs/testing';
import type { Connection } from 'mongoose';
import request from 'supertest';
import { App } from 'supertest/types.js';
import { AppModule } from './../src/app.module.js';

// Base aparte para no tocar los datos de desarrollo; se borra al terminar.
process.env.MONGODB_URI ??= 'mongodb://localhost:27017/tienda-e2e';

describe('Products GraphQL API (e2e)', () => {
  let app: INestApplication<App>;

  const gql = (query: string, variables?: Record<string, unknown>) =>
    request(app.getHttpServer()).post('/graphql').send({ query, variables });

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));
    await app.init();
    await app.get<Connection>(getConnectionToken()).dropDatabase();
  });

  afterAll(async () => {
    await app.get<Connection>(getConnectionToken()).dropDatabase();
    await app.close();
  });

  it('registra, consulta y actualiza el stock de un producto', async () => {
    const created = await gql(
      `mutation ($input: CreateProductInput!) { createProduct(input: $input) { id name price stock inStock } }`,
      { input: { name: 'Yerba', price: 3500, stock: 10 } },
    );
    expect(created.body.data.createProduct).toEqual({
      id: 1,
      name: 'Yerba',
      price: 3500,
      stock: 10,
      inStock: true,
    });

    const list = await gql(`{ products { id name } }`);
    expect(list.body.data.products).toEqual([{ id: 1, name: 'Yerba' }]);

    const updated = await gql(`mutation { updateStock(input: { id: 1, stock: 0 }) { stock inStock } }`);
    expect(updated.body.data.updateStock).toEqual({ stock: 0, inStock: false });

    const discounted = await gql(`{ product(id: 1) { finalPrice(discount: TWENTY_PERCENT) } }`);
    expect(discounted.body.data.product.finalPrice).toBe(2800);
  });

  it('rechaza precios negativos con un mensaje claro', async () => {
    const response = await gql(
      `mutation { createProduct(input: { name: "X", price: -1, stock: 1 }) { id } }`,
    );

    expect(response.body.errors[0].message).toContain('El precio no puede ser negativo');
  });

  it('informa cuando el producto no existe', async () => {
    const response = await gql(`{ product(id: 999) { id } }`);

    expect(response.body.errors[0].message).toBe('No existe el producto con id 999');
    expect(response.body.errors[0].extensions.code).toBe('NOT_FOUND');
  });
});
