import { AdminStats } from '../types';
import { orders, discountCodes } from '../store/data';

export class AdminService {
  // Get admin statistics
  static getStats(): AdminStats {
    // Total items purchased
    const totalItemsPurchased = orders.reduce((total, order) => {
      return total + order.items.reduce((sum, item) => sum + item.quantity, 0);
    }, 0);

    // Total revenue (sum of all order totals)
    const totalRevenue = orders.reduce((total, order) => total + order.total, 0);

    // Total discount codes generated
    const totalDiscountCodes = discountCodes.size;

    // Total discounts given (sum of all discounts applied)
    const totalDiscountsGiven = orders.reduce((total, order) => total + order.discount, 0);

    return {
      totalItemsPurchased,
      totalRevenue: Math.round(totalRevenue * 100) / 100,
      totalDiscountCodes,
      totalDiscountsGiven: Math.round(totalDiscountsGiven * 100) / 100,
    };
  }
}