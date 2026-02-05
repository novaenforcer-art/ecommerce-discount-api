export interface Product {
  id: string;
  name: string;
  price: number;
  description?: string;
}

export interface CartItem {
  productId: string;
  quantity: number;
  price: number;
}

export interface Cart {
  id: string;
  items: CartItem[];
  createdAt: Date;
}

export interface Order {
  id: string;
  cartId: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  total: number;
  discountCode?: string;
  createdAt: Date;
}

export interface DiscountCode {
  code: string;
  percentage: number;
  isUsed: boolean;
  createdAt: Date;
  usedAt?: Date;
  orderId?: string;
}

export interface AdminStats {
  totalItemsPurchased: number;
  totalRevenue: number;
  totalDiscountCodes: number;
  totalDiscountsGiven: number;
}