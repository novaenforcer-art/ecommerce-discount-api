import { NextRequest, NextResponse } from 'next/server';
import { CartService } from '../../../../../lib/services/cartService';
import { products } from '../../../../../lib/store/data';
import { carts } from '../../../../../lib/store/data';// Import for debugging

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id: cartId } = await params;

    console.log('Requested cartId:', cartId);
    console.log('Available carts:', Array.from(carts.keys()));

    const cart = CartService.getCart(cartId);

    if (!cart) {
      return NextResponse.json(
        { 
          error: 'Cart not found',
          requestedId: cartId,
          availableCarts: Array.from(carts.keys()),
          hint: 'Cart may have been cleared due to server restart (in-memory storage)'
        },
        { status: 404 }
      );
    }

    // Enrich cart items with product details
    const enrichedItems = cart.items.map(item => {
      const product = products.find(p => p.id === item.productId);
      return {
        ...item,
        product: product ? {
          id: product.id,
          name: product.name,
          description: product.description,
        } : null,
        itemTotal: item.price * item.quantity,
      };
    });

    const total = CartService.calculateTotal(cart);

    return NextResponse.json({
      success: true,
      cart: {
        id: cart.id,
        items: enrichedItems,
        createdAt: cart.createdAt,
      },
      summary: {
        totalItems: cart.items.reduce((sum, item) => sum + item.quantity, 0),
        subtotal: total,
      },
    });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Failed to get cart details' },
      { status: 500 }
    );
  }
}