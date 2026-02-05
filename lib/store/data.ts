import { Product, Cart, Order, DiscountCode } from '../types';

// Mock products
export const products: Product[] = [
  { id: 'p1', name: 'Laptop', price: 1000, description: 'High-performance laptop' },
  { id: 'p2', name: 'Mouse', price: 29.99, description: 'Wireless mouse' },
  { id: 'p3', name: 'Keyboard', price: 79.99, description: 'Mechanical keyboard' },
  { id: 'p4', name: 'Monitor', price: 299.99, description: '27-inch 4K monitor' },
  { id: 'p5', name: 'Headphones', price: 149.99, description: 'Noise-cancelling headphones' },
];

// Constants
export const NTH_ORDER = 5; // Every 5th order
export const DISCOUNT_PERCENTAGE = 5; // 5% discount

// Singleton pattern to prevent re-initialization during HMR
declare global {
  var __carts: Map<string, Cart> | undefined;
  var __orders: Order[] | undefined;
  var __discountCodes: Map<string, DiscountCode> | undefined;
}

// In-memory storage with HMR persistence
export const carts: Map<string, Cart> = global.__carts || new Map();
export const orders: Order[] = global.__orders || [];
export const discountCodes: Map<string, DiscountCode> = global.__discountCodes || new Map();

// Preserve data across HMR in development
if (process.env.NODE_ENV !== 'production') {
  global.__carts = carts;
  global.__orders = orders;
  global.__discountCodes = discountCodes;
}




