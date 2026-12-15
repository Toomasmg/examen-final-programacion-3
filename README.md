# Examen Final · Programación III

Solución Full Stack del examen final: lógica de programación, API con **NestJS + GraphQL + MongoDB** y frontend con **ReactJS + Apollo Client**.

| Enunciado | Qué incluye | Carpeta |
| --- | --- | --- |
| 1 · Lógica (30 pts) | Pulsaciones en teclado telefónico, CLI y tests | [`enunciado-1-logica/`](enunciado-1-logica) |
| 2 · Backend (35 pts) | API GraphQL de productos, patrones Repository y Strategy | [`enunciado-2-backend/`](enunciado-2-backend) |
| 3 · Frontend (35 pts) | Listado, buscador, estado de stock y formulario de alta | [`enunciado-3-frontend/`](enunciado-3-frontend) |

```
examen-final-programacion-3/
├── enunciado-1-logica/      # Enunciado 1: teclado telefónico (TypeScript)
├── enunciado-2-backend/     # Enunciado 2: API NestJS + GraphQL + MongoDB
├── enunciado-3-frontend/    # Enunciado 3: interfaz ReactJS + Apollo Client
├── docs/                    # Explicación de los patrones Repository y Strategy
└── docker-compose.yml       # MongoDB para desarrollo
```

## Requisitos

- Node.js 20 o superior (probado con Node 24)
- MongoDB en `localhost:27017`: con Docker (`docker compose up -d`) o una instalación local

## Puesta en marcha

```bash
npm install                                   # instala los tres paquetes (npm workspaces)
docker compose up -d                          # levanta MongoDB (o usar uno local)
cp enunciado-2-backend/.env.example enunciado-2-backend/.env     # configuración del backend
cp enunciado-3-frontend/.env.example enunciado-3-frontend/.env   # opcional: URL del backend

npm run dev:backend                           # API en http://localhost:3000/graphql
npm run dev:frontend                          # interfaz en http://localhost:5173
```

En `http://localhost:3000/graphql` se abre Apollo Sandbox para probar las operaciones.

### Scripts

| Comando | Qué hace |
| --- | --- |
| `npm run keypad -- PERRO` | Ejecuta el Enunciado 1 por consola |
| `npm test` | Tests unitarios de lógica y backend (no necesitan MongoDB) |
| `npm run test:e2e` | Tests end-to-end de la API contra MongoDB (base `tienda-e2e`) |
| `npm run build` | Compila backend y frontend |

## Enunciado 1 · Teclado telefónico

Cada letra está en una tecla fija (2 = abc … 9 = wxyz) y se pulsa tantas veces como su posición en el grupo.

```
$ npm run keypad -- PERRO
  P = 7
  E = 33
  R = 777
  R = 777
  O = 666
Secuencia: 7 - 33 - 777 - 777 - 666
Total de pulsaciones: 12
```

- `calculateKeyPresses(word)`: regla del examen. Un `Map` precalculado letra → { tecla, pulsaciones } da búsquedas O(1); la palabra se recorre una vez (O(n)). Las letras repetidas se procesan una por una y los caracteres fuera del teclado lanzan `InvalidCharacterError`.
- `minimumPushesWithRemap(word)`: variante clásica (LeetCode 3014/3016) en la que las letras se reasignan para minimizar pulsaciones. Greedy por frecuencia: la letra en la posición `i` cuesta `floor(i / 8) + 1`.
- La misma función se reutiliza en la pestaña «Teclado» del frontend.

## Enunciado 2 · API de productos

Estructura generada con Nest CLI (`nest new` y `nest g resource products`, GraphQL *code first*):

```
enunciado-2-backend/src/
├── main.ts                      # ValidationPipe global y CORS
├── app.module.ts                # Config, GraphQL (Apollo) y módulos
├── common/graphql/              # Formato de errores GraphQL
├── database/                    # Conexión a MongoDB e ids numéricos autoincrementales
└── products/
    ├── entities/                # Tipo GraphQL Product { id, name, price, stock }
    ├── schemas/                 # Esquema Mongoose
    ├── dto/                     # Inputs con validaciones (class-validator)
    ├── repositories/            # Patrón Repository
    ├── discounts/               # Patrón Strategy
    ├── products.resolver.ts     # Operaciones GraphQL
    ├── products.service.ts      # Lógica de negocio
    └── products.module.ts
```

### Operaciones

```graphql
query { products(search: "yer") { id name price stock inStock } }        # todos (filtro opcional)
query { product(id: 1) { id name price stock } }                         # por ID
mutation { createProduct(input: { name: "Yerba", price: 3500, stock: 10 }) { id } }
mutation { updateStock(input: { id: 1, stock: 0 }) { stock inStock } }
query { products { name finalPrice(discount: TEN_PERCENT) } }           # Strategy
```

### Validaciones

- Precio y stock no pueden ser negativos; el nombre es obligatorio y el precio admite hasta 2 decimales.
- Se validan en los DTO (`@Min(0)`), en el service (regla de negocio) y en el esquema de MongoDB (`min: 0`).
- Un producto inexistente devuelve el error `NOT_FOUND` con el mensaje «No existe el producto con id X».

### Patrones de diseño

- **Repository** (aplicado): el service depende de `ProductsRepository`, no de MongoDB.
- **Strategy** (explicado e implementado): políticas de descuento intercambiables (0 %, 10 %, 20 %).

La explicación completa está en [`docs/patrones-de-diseno.md`](docs/patrones-de-diseno.md).

## Enunciado 3 · Frontend

```
enunciado-3-frontend/src/
├── app/apollo-client.ts         # Configuración de Apollo Client
├── shared/                      # Hooks, componentes y utilidades reutilizables
└── features/
    ├── products/
    │   ├── api/                 # Consultas y mutations GraphQL tipadas
    │   ├── hooks/               # useProducts, useCreateProduct (consumo de datos)
    │   └── components/          # Componentes de presentación
    └── keypad/                  # Enunciado 1 en la interfaz
```

- Listado con nombre, precio y stock, y estado **Disponible** o **Agotado** (color, ícono y texto).
- Buscador por nombre con *debounce* (`useState` + `useEffect`) que consulta al servidor.
- Formulario de alta con validación nativa del navegador; los errores del backend se muestran debajo.
- Los componentes no conocen Apollo: los datos llegan por hooks propios.
- Estados de carga, lista vacía, error con «Reintentar» y confirmación de alta.

## Flujo de trabajo con Git

```
main ← release/1.0.0 ← develop ← feature/logic-keypad
                                ← feature/backend-products
                                ← feature/frontend-products
```

- `main`: versiones entregables, etiquetadas (`v1.0.0`).
- `develop`: integración. Cada funcionalidad se desarrolla en su `feature/*` y se une con merge `--no-ff` para conservar el historial.
- `release/*`: preparación de la versión (documentación); se une a `main` y vuelve a `develop`.
- Commits con [Conventional Commits](https://www.conventionalcommits.org/) (`feat`, `fix`, `refactor`, `chore`…).

## Registro de uso de Inteligencia Artificial

Según las condiciones del examen, declaro las herramientas de IA utilizadas:

| Herramienta | Para qué se usó |
| --- | --- |
| **Claude Code** (Anthropic) | Asistente de desarrollo: propuesta de arquitectura y estructura del monorepo, generación y refactorización de código del backend, frontend y lógica, escritura de tests, revisión de documentación de librerías (NestJS 12, Apollo Client 4), detección y corrección de errores y redacción de este README. |

Decisiones tomadas por mí durante el desarrollo: monorepo público, MongoDB con Docker, estructura de carpetas generada por Nest CLI, flujo de ramas `main`/`develop`/`feature`/`release` y alcance de cada enunciado.

Verifiqué el funcionamiento ejecutando los tests (unitarios y end-to-end), probando la API en Apollo Sandbox y la interfaz en el navegador. Soy responsable del código entregado y puedo explicar cada decisión técnica.
