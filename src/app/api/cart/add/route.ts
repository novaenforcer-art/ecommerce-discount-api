import { NextRequest, NextResponse } from 'next/server';
import { CartService } from '../../../../../lib/services/cartService';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { cartId, productId, quantity } = body;

    if (!productId) {
      return NextResponse.json(
        { error: 'Product ID is required' },
        { status: 400 }
      );
    }

    if (!quantity || quantity <= 0) {
      return NextResponse.json(
        { error: 'Valid quantity is required' },
        { status: 400 }
      );
    }

    const cart = CartService.addItem(cartId, productId, quantity);
    const total = CartService.calculateTotal(cart);

    return NextResponse.json({
      success: true,
      cart,
      total,
    });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Failed to add item to cart' },
      { status: 400 }
    );
  }
}