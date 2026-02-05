import { CartService } from "../../../lib/services/cartService";
import { carts } from "../../../lib/store/data";

describe('CartService', () => {
  beforeEach(() => {
    carts.clear();
  });

  describe('addItem', () => {
    it('should create a new cart and add item', () => {
      const cart = CartService.addItem('', 'p1', 2);
      
      expect(cart.items).toHaveLength(1);
      expect(cart.items[0].productId).toBe('p1');
      expect(cart.items[0].quantity).toBe(2);
    });

    it('should add quantity if item already exists', () => {
      const cart1 = CartService.addItem('', 'p1', 2);
      const cart2 = CartService.addItem(cart1.id, 'p1', 3);
      
      expect(cart2.items).toHaveLength(1);
      expect(cart2.items[0].quantity).toBe(5);
    });

    it('should throw error for invalid product', () => {
      expect(() => {
        CartService.addItem('', 'invalid', 1);
      }).toThrow('Product not found');
    });

    it('should throw error for invalid quantity', () => {
      expect(() => {
        CartService.addItem('', 'p1', 0);
      }).toThrow('Quantity must be greater than 0');
    });
  });

  describe('removeItem', () => {
    it('should remove item from cart', () => {
      const cart1 = CartService.addItem('', 'p1', 2);
      CartService.addItem(cart1.id, 'p2', 1);
      
      const cart2 = CartService.removeItem(cart1.id, 'p1');
      
      expect(cart2.items).toHaveLength(1);
      expect(cart2.items[0].productId).toBe('p2');
    });

    it('should throw error for non-existent cart', () => {
      expect(() => {
        CartService.removeItem('invalid', 'p1');
      }).toThrow('Cart not found');
    });
  });

  describe('calculateTotal', () => {
    it('should calculate correct total', () => {
      const cart = CartService.addItem('', 'p1', 2); // 1000 * 2 = 2000
      CartService.addItem(cart.id, 'p2', 3); // 29.99 * 3 = 89.97
      
      const total = CartService.calculateTotal(cart);
      
      expect(total).toBe(2089.97);
    });

    it('should return 0 for empty cart', () => {
      const cart = CartService.getOrCreateCart();
      const total = CartService.calculateTotal(cart);
      
      expect(total).toBe(0);
    });
  });
});