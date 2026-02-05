import { v4 as uuidv4 } from 'uuid';
import { DiscountCode } from '../types';
import { discountCodes, orders, NTH_ORDER, DISCOUNT_PERCENTAGE } from '../store/data';

export class DiscountService {
  // Generate discount code
  static generateDiscountCode(): DiscountCode {
    const code = `DISCOUNT-${uuidv4().substring(0, 8).toUpperCase()}`;
    
    const discountCode: DiscountCode = {
      code,
      percentage: DISCOUNT_PERCENTAGE,
      isUsed: false,
      createdAt: new Date(),
    };

    discountCodes.set(code, discountCode);
    return discountCode;
  }

  // Check if discount code is valid
  static validateDiscountCode(code: string): { valid: boolean; discount?: DiscountCode; error?: string } {
    const discount = discountCodes.get(code);

    if (!discount) {
      return { valid: false, error: 'Invalid discount code' };
    }

    if (discount.isUsed) {
      return { valid: false, error: 'Discount code already used' };
    }

    return { valid: true, discount };
  }

  // Mark discount code as used
  static useDiscountCode(code: string, orderId: string): void {
    const discount = discountCodes.get(code);
    
    if (discount) {
      discount.isUsed = true;
      discount.usedAt = new Date();
      discount.orderId = orderId;
      discountCodes.set(code, discount);
    }
  }

  // Check if we should generate discount (every nth order)
  static shouldGenerateDiscount(): boolean {
    return orders.length > 0 && orders.length % NTH_ORDER === 0;
  }

  // Get all discount codes
  static getAllDiscountCodes(): DiscountCode[] {
    return Array.from(discountCodes.values());
  }

  // Calculate discount amount
  static calculateDiscount(subtotal: number, percentage: number): number {
    return Math.round((subtotal * percentage / 100) * 100) / 100;
  }
}