import { NextRequest, NextResponse } from 'next/server';
import { CartService } from '../../../../lib/services/cartService';
import { OrderService } from '../../../../lib/services/orderService';
import { DiscountService } from '../../../../lib/services/discountService';
import { carts } from '../../../../lib/store/data';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { cartId, discountCode } = body;

    if (!cartId) {
      return NextResponse.json(
        { error: 'Cart ID is required' },
        { status: 400 }
      );
    }

    const cart = CartService.getCart(cartId);

    if (!cart) {
      return NextResponse.json(
        { error: 'Cart not found' },
        { status: 404 }
      );
    }

    if (cart.items.length === 0) {
      return NextResponse.json(
        { error: 'Cart is empty' },
        { status: 400 }
      );
    }

    // Create order (will validate discount code if provided)
    const order = OrderService.createOrder(cart, discountCode);

    // Check if we should generate a new discount code
    let newDiscountCode = null;
    if (DiscountService.shouldGenerateDiscount()) {
      newDiscountCode = DiscountService.generateDiscountCode();
    }

    return NextResponse.json({
      success: true,
      order,
      message: 'Order placed successfully',
      ...(newDiscountCode && {
        reward: {
          message: `Congratulations! You've earned a ${newDiscountCode.percentage}% discount code for your next order!`,
          discountCode: newDiscountCode.code,
        },
      }),
    });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Failed to checkout' },
      { status: 400 }
    );
  }
}