import { DiscountService } from "../../../lib/services/discountService";
import { discountCodes, orders } from "../../../lib/store/data";

describe('DiscountService', () => {
  beforeEach(() => {
    discountCodes.clear();
    orders.length = 0;
  });

  describe('generateDiscountCode', () => {
    it('should generate a valid discount code', () => {
      const discount = DiscountService.generateDiscountCode();
      
      expect(discount.code).toContain('DISCOUNT-');
      expect(discount.percentage).toBe(5);
      expect(discount.isUsed).toBe(false);
    });

    it('should store discount code', () => {
      const discount = DiscountService.generateDiscountCode();
      
      expect(discountCodes.has(discount.code)).toBe(true);
    });
  });

  describe('validateDiscountCode', () => {
    it('should validate existing unused code', () => {
      const discount = DiscountService.generateDiscountCode();
      const result = DiscountService.validateDiscountCode(discount.code);
      
      expect(result.valid).toBe(true);
      expect(result.discount).toBeDefined();
    });

    it('should reject invalid code', () => {
      const result = DiscountService.validateDiscountCode('INVALID');
      
      expect(result.valid).toBe(false);
      expect(result.error).toBe('Invalid discount code');
    });

    it('should reject used code', () => {
      const discount = DiscountService.generateDiscountCode();
      DiscountService.useDiscountCode(discount.code, 'order-123');
      
      const result = DiscountService.validateDiscountCode(discount.code);
      
      expect(result.valid).toBe(false);
      expect(result.error).toBe('Discount code already used');
    });
  });

  describe('shouldGenerateDiscount', () => {
    it('should return true for every 5th order', () => {
      // Add 5 mock orders
      for (let i = 0; i < 5; i++) {
        orders.push({
          id: `order-${i}`,
          cartId: `cart-${i}`,
          items: [],
          subtotal: 100,
          discount: 0,
          total: 100,
          createdAt: new Date(),
        });
      }
      
      expect(DiscountService.shouldGenerateDiscount()).toBe(true);
    });

    it('should return false for non-5th order', () => {
      for (let i = 0; i < 3; i++) {
        orders.push({
          id: `order-${i}`,
          cartId: `cart-${i}`,
          items: [],
          subtotal: 100,
          discount: 0,
          total: 100,
          createdAt: new Date(),
        });
      }
      
      expect(DiscountService.shouldGenerateDiscount()).toBe(false);
    });
  });

  describe('calculateDiscount', () => {
    it('should calculate correct discount amount', () => {
      const discount = DiscountService.calculateDiscount(100, 5);
      expect(discount).toBe(5);
    });

    it('should round to 2 decimal places', () => {
      const discount = DiscountService.calculateDiscount(99.99, 5);
      expect(discount).toBe(5);
    });
  });
});