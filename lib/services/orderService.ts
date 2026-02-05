import { v4 as uuidv4 } from 'uuid';
import { Order, Cart } from '../types';
import { orders } from '../store/data';
import { CartService } from './cartService';
import { DiscountService } from './discountService';

export class OrderService {
  // Create order from cart
  static createOrder(cart: Cart, discountCode?: string): Order {
    const subtotal = CartService.calculateTotal(cart);
    let discount = 0;
    let validDiscountCode: string | undefined;

    // Validate and apply discount if provided
    if (discountCode) {
      const validation = DiscountService.validateDiscountCode(discountCode);
      
      if (!validation.valid) {
        throw new Error(validation.error || 'Invalid discount code');
      }

      if (validation.discount) {
        discount = DiscountService.calculateDiscount(subtotal, validation.discount.percentage);
        validDiscountCode = discountCode;
      }
    }

    const total = subtotal - discount;

    const order: Order = {
      id: uuidv4(),
      cartId: cart.id,
      items: [...cart.items],
      subtotal,
      discount,
      total,
      discountCode: validDiscountCode,
      createdAt: new Date(),
    };

    orders.push(order);

    // Mark discount code as used
    if (validDiscountCode) {
      DiscountService.useDiscountCode(validDiscountCode, order.id);
    }

    return order;
  }

  // Get all orders
  static getAllOrders(): Order[] {
    return orders;
  }

  // Get order by ID
  static getOrderById(orderId: string): Order | undefined {
    return orders.find(order => order.id === orderId);
  }
}