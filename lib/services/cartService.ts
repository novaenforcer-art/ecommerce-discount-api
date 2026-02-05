import { v4 as uuidv4 } from 'uuid';
import { Cart, CartItem } from '../types';
import { carts, products } from '../store/data';

export class CartService {
  // Get or create cart
  static getOrCreateCart(cartId?: string): Cart {
    if (cartId && carts.has(cartId)) {
      return carts.get(cartId)!;
    }
    
    const newCart: Cart = {
      id: uuidv4(),
      items: [],
      createdAt: new Date(),
    };
    
    carts.set(newCart.id, newCart);
    return newCart;
  }

  // Add item to cart
  static addItem(cartId: string, productId: string, quantity: number): Cart {
    const cart = this.getOrCreateCart(cartId);
    const product = products.find(p => p.id === productId);
    
    if (!product) {
      throw new Error('Product not found');
    }

    if (quantity <= 0) {
      throw new Error('Quantity must be greater than 0');
    }

    // Check if item already exists in cart
    const existingItem = cart.items.find(item => item.productId === productId);
    
    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      cart.items.push({
        productId,
        quantity,
        price: product.price,
      });
    }

    carts.set(cart.id, cart);
    return cart;
  }

  // Remove item from cart
  static removeItem(cartId: string, productId: string): Cart {
    const cart = carts.get(cartId);
    
    if (!cart) {
      throw new Error('Cart not found');
    }

    cart.items = cart.items.filter(item => item.productId !== productId);
    carts.set(cart.id, cart);
    return cart;
  }

  // Update item quantity
  static updateQuantity(cartId: string, productId: string, quantity: number): Cart {
    const cart = carts.get(cartId);
    
    if (!cart) {
      throw new Error('Cart not found');
    }

    if (quantity <= 0) {
      throw new Error('Quantity must be greater than 0');
    }

    const item = cart.items.find(item => item.productId === productId);
    
    if (!item) {
      throw new Error('Item not found in cart');
    }

    item.quantity = quantity;
    carts.set(cart.id, cart);
    return cart;
  }

  // Get cart
  static getCart(cartId: string): Cart | null {
    return carts.get(cartId) || null;
  }

  // Calculate cart total
  static calculateTotal(cart: Cart): number {
    return cart.items.reduce((total, item) => {
      return total + (item.price * item.quantity);
    }, 0);
  }
}