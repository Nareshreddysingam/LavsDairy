import { Product } from '../types';
import { products as defaultProducts } from '../data/products';

const STORAGE_KEY = 'lavs_products';

export function getProducts(): Product[] {
  const data = localStorage.getItem(STORAGE_KEY);
  if (data) {
    try {
      return JSON.parse(data);
    } catch {
      return [...defaultProducts];
    }
  }
  return [...defaultProducts];
}

export function setProducts(products: Product[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
}

export function resetProducts() {
  setProducts([...defaultProducts]);
}