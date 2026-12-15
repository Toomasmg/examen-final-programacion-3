import { useQuery } from '@apollo/client/react';
import { useDebouncedValue } from '../../../shared/hooks/useDebouncedValue';
import { getErrorMessage } from '../../../shared/utils/get-error-message';
import { PRODUCTS_QUERY } from '../api/products.graphql';

/** Obtiene los productos del backend filtrados por nombre (búsqueda en el servidor). */
export function useProducts(search: string) {
  const debouncedSearch = useDebouncedValue(search.trim());

  const { data, previousData, loading, error, refetch } = useQuery(PRODUCTS_QUERY, {
    variables: { search: debouncedSearch || null },
  });

  return {
    // Mientras llega la nueva búsqueda se sigue mostrando la lista anterior.
    products: (data ?? previousData)?.products ?? [],
    isFirstLoad: loading && !data && !previousData,
    isRefreshing: loading && Boolean(previousData),
    error: error ? getErrorMessage(error) : null,
    retry: () => refetch(),
  };
}
