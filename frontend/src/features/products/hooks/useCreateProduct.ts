import { useMutation } from '@apollo/client/react';
import { getErrorMessage } from '../../../shared/utils/get-error-message';
import { CREATE_PRODUCT_MUTATION, PRODUCTS_QUERY } from '../api/products.graphql';
import type { NewProduct, Product } from '../types';

/** Registra un producto y refresca el listado para que aparezca al instante. */
export function useCreateProduct() {
  const [mutate, { loading, error, reset }] = useMutation(CREATE_PRODUCT_MUTATION, {
    refetchQueries: [PRODUCTS_QUERY],
    awaitRefetchQueries: true,
  });

  const createProduct = async (input: NewProduct): Promise<Product | null> => {
    try {
      const result = await mutate({ variables: { input } });
      return result.data?.createProduct ?? null;
    } catch {
      // El error ya queda expuesto en `error` para mostrarlo en el formulario.
      return null;
    }
  };

  return {
    createProduct,
    isSaving: loading,
    error: error ? getErrorMessage(error) : null,
    clearError: reset,
  };
}
