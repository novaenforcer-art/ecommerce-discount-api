import { NextResponse } from 'next/server';
import { AdminService } from '../../../../../lib/services/adminService';
import { DiscountService } from '../../../../../lib/services/discountService';
import { OrderService } from '../../../../../lib/services/orderService';

export async function GET() {
  try {
    const stats = AdminService.getStats();
    const allDiscountCodes = DiscountService.getAllDiscountCodes();
    const allOrders = OrderService.getAllOrders();

    return NextResponse.json({
      success: true,
      stats,
      discountCodes: allDiscountCodes,
      orders: allOrders,
    });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Failed to get admin stats' },
      { status: 500 }
    );
  }
}