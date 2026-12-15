import type { Product } from '../types';
import { formatPrice } from '../utils/format-price';
import { StockBadge } from './StockBadge';

interface ProductListProps {
  products: Product[];
  isRefreshing: boolean;
}

export function ProductList({ products, isRefreshing }: ProductListProps) {
  return (
    <div className="table-wrapper" aria-busy={isRefreshing}>
      <table className="product-table">
        <caption className="visually-hidden">Listado de productos</caption>
        <thead>
          <tr>
            <th scope="col">Nombre</th>
            <th scope="col" className="numeric">
              Precio
            </th>
            <th scope="col" className="numeric">
              Stock
            </th>
            <th scope="col">Estado</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr key={product.id} className={product.inStock ? undefined : 'is-sold-out'}>
              <th scope="row">{product.name}</th>
              <td className="numeric">{formatPrice(product.price)}</td>
              <td className="numeric">{product.stock}</td>
              <td>
                <StockBadge inStock={product.inStock} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
