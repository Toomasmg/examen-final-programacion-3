import { gql, type TypedDocumentNode } from '@apollo/client';
import type { NewProduct, Product } from '../types';

const PRODUCT_FIELDS = gql`
  fragment ProductFields on Product {
    id
    name
    price
    stock
    inStock
  }
`;

export const PRODUCTS_QUERY: TypedDocumentNode<{ products: Product[] }, { search?: string | null }> = gql`
  query Products($search: String) {
    products(search: $search) {
      ...ProductFields
    }
  }
  ${PRODUCT_FIELDS}
`;

export const CREATE_PRODUCT_MUTATION: TypedDocumentNode<{ createProduct: Product }, { input: NewProduct }> =
  gql`
    mutation CreateProduct($input: CreateProductInput!) {
      createProduct(input: $input) {
        ...ProductFields
      }
    }
    ${PRODUCT_FIELDS}
  `;
