import { NextResponse } from 'next/server';
import { DiscountService } from '../../../../../lib/services/discountService';

export async function POST() {
  try {
    const discountCode = DiscountService.generateDiscountCode();

    return NextResponse.json({
      success: true,
      discountCode,
      message: 'Discount code generated successfully',
    });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Failed to generate discount code' },
      { status: 500 }
    );
  }
}