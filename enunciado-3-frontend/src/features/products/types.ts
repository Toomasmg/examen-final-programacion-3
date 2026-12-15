export interface Product {
  id: number;
  name: string;
  price: number;
  stock: number;
  inStock: boolean;
}

export interface NewProduct {
  name: string;
  price: number;
  stock: number;
}
