export interface Product {
  id?: string;
  name: string;
  category: string;
  unitCost: number;
  createdAt?: string;
}

export type ProductPayload = Pick<Product, 'name' | 'category' | 'unitCost'>;
