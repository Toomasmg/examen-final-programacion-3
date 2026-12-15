import { useState } from 'react';
import { StatusMessage } from '../../../shared/components/StatusMessage';
import { useProducts } from '../hooks/useProducts';
import { ProductForm } from './ProductForm';
import { ProductList } from './ProductList';
import { ProductSearch } from './ProductSearch';

export function ProductsPage() {
  const [search, setSearch] = useState('');
  const { products, isFirstLoad, isRefreshing, error, retry } = useProducts(search);

  const renderContent = () => {
    if (isFirstLoad) return <StatusMessage variant="loading">Cargando productos…</StatusMessage>;

    if (error) {
      return (
        <div className="error-block">
          <StatusMessage variant="error">{error}</StatusMessage>
          <button type="button" className="button button--secondary" onClick={retry}>
            Reintentar
          </button>
        </div>
      );
    }

    if (products.length === 0) {
      return (
        <StatusMessage variant="empty">
          {search.trim()
            ? `Ningún producto coincide con «${search.trim()}».`
            : 'Todavía no hay productos. Registrá el primero.'}
        </StatusMessage>
      );
    }

    return <ProductList products={products} isRefreshing={isRefreshing} />;
  };

  return (
    <div className="products-layout">
      <section className="panel" aria-labelledby="products-title">
        <div className="panel__header">
          <h2 id="products-title">Productos</h2>
          {!isFirstLoad && !error && (
            <span className="counter">
              {products.length} {products.length === 1 ? 'producto' : 'productos'}
            </span>
          )}
        </div>
        <ProductSearch value={search} onChange={setSearch} />
        {renderContent()}
      </section>

      <aside className="panel panel--form">
        <ProductForm />
      </aside>
    </div>
  );
}
