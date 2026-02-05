import { Product, Cart, Order, DiscountCode } from '../types';

// Mock products
export const products: Product[] = [
  { id: 'p1', name: 'Laptop', price: 999.99, description: 'High-performance laptop' },
  { id: 'p2', name: 'Mouse', price: 29.99, description: 'Wireless mouse' },
  { id: 'p3', name: 'Keyboard', price: 79.99, description: 'Mechanical keyboard' },
  { id: 'p4', name: 'Monitor', price: 299.99, description: '27-inch 4K monitor' },
  { id: 'p5', name: 'Headphones', price: 149.99, description: 'Noise-cancelling headphones' },
];

// In-memory storage
export const carts: Map<string, Cart> = new Map();
export const orders: Order[] = [];
export const discountCodes: Map<string, DiscountCode> = new Map();

// Constants
export const NTH_ORDER = 5; // Every 5th order
export const DISCOUNT_PERCENTAGE = 5; // 5% discount