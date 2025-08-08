export type Category = 'Shoes' | 'Electronics' | 'Home' | 'Grocery' | 'Books' | 'Sports';

export interface Product {
  id: number;
  name: string;
  price: number;       // USD
  category: Category;
  description: string;
  rating: number;      // 0..5
}