import { NextRequest, NextResponse } from 'next/server';
import { CartService } from '../../../../../lib/services/cartService';

export async function DELETE(request: NextRequest) {
  try {
    const body = await request.json();
    const { cartId, productId } = body;

    if (!cartId || !productId) {
      return NextResponse.json(
        { error: 'Cart ID and Product ID are required' },
        { status: 400 }
      );
    }

    const cart = CartService.removeItem(cartId, productId);
    const total = CartService.calculateTotal(cart);

    return NextResponse.json({
      success: true,
      cart,
      total,
    });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Failed to remove item from cart' },
      { status: 400 }
    );
  }
}