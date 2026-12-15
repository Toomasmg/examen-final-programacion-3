# Patrones de diseño

## Repository (aplicado)

**Problema:** si el service usa Mongoose directamente, la lógica de negocio queda atada a MongoDB y no se puede probar sin una base de datos.

**Solución:** el acceso a datos se esconde detrás de un contrato.

```
ProductsService ──depende de──▶ ProductsRepository (clase abstracta)
                                        ▲
                   ┌────────────────────┴────────────────────┐
          MongoProductsRepository                 InMemoryProductsRepository
          (producción, Mongoose)                  (tests unitarios)
```

| Archivo | Rol |
| --- | --- |
| `enunciado-2-backend/src/products/repositories/products.repository.ts` | Contrato: `findAll`, `findById`, `create`, `updateStock` |
| `enunciado-2-backend/src/products/repositories/mongo-products.repository.ts` | Implementación con MongoDB |
| `enunciado-2-backend/src/products/repositories/in-memory-products.repository.ts` | Implementación en memoria para tests |
| `enunciado-2-backend/src/products/products.module.ts` | Decide qué implementación se inyecta |

```ts
{ provide: ProductsRepository, useClass: MongoProductsRepository }
```

- El service no importa nada de Mongoose: solo conoce `ProductsRepository`.
- Cambiar de base de datos es escribir otra implementación y cambiar esa línea.
- `ProductsRepository` es una **clase abstracta** y no una `interface` porque las interfaces de TypeScript no existen en tiempo de ejecución y la inyección de dependencias de Nest necesita un token real.

## Strategy (explicado e implementado)

**Problema:** la tienda necesita distintas políticas de descuento (sin descuento, 10 %, 20 %) y en el futuro puede haber más. Con un `switch (policy)` dentro del service, cada política nueva obliga a modificar código que ya funciona.

**Solución:** cada política es una clase intercambiable con la misma interfaz; un *contexto* elige cuál usar.

```
                 DiscountService (contexto)
                 apply(price, policy)
                          │ busca en un Map<policy, strategy>
        ┌─────────────────┼──────────────────────┐
 NoDiscountStrategy   PercentageDiscountStrategy(10)   PercentageDiscountStrategy(20)
        └──────── implementan DiscountStrategy { apply(price): number } ───────┘
```

| Archivo | Rol |
| --- | --- |
| `discounts/discount.strategy.ts` | Interfaz `DiscountStrategy` y estrategias concretas |
| `discounts/discount.service.ts` | Contexto: elige la estrategia según la política |
| `discounts/discount-policy.enum.ts` | Enum `DiscountPolicy` expuesto en GraphQL |
| `products.module.ts` | Registra la lista de estrategias disponibles |

Uso desde GraphQL, como campo calculado del producto:

```graphql
query {
  products {
    name
    price
    finalPrice(discount: TWENTY_PERCENT)
  }
}
```

**Agregar una política nueva (por ejemplo, 30 %):**

1. Agregar `THIRTY_PERCENT` al enum `DiscountPolicy`.
2. Registrar `new PercentageDiscountStrategy(DiscountPolicy.THIRTY_PERCENT, 30)` en `products.module.ts`.

`DiscountService` no se modifica: el código queda **abierto a extensión y cerrado a modificación** (principio Open/Closed). Una política con otra lógica, por ejemplo «2x1» o «descuento por monto fijo», sería otra clase que implementa `DiscountStrategy`.
