# E-Commerce Discount API

A Next.js-based e-commerce backend API with an intelligent discount system that rewards customers every 5th order with a 5% discount code.

## Features

- 🛒 **Cart Management**: Add, update, remove items from cart
- 💳 **Checkout System**: Process orders with discount code validation
- 🎁 **Automatic Rewards**: Every 5th order generates a 5% discount code
- 📊 **Admin Dashboard**: Track sales, discounts, and revenue
- ✅ **Fully Tested**: Comprehensive unit tests for business logic

## Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript
- **Storage**: In-memory (Map & Arrays)
- **Testing**: Jest + React Testing Library
- **API**: RESTful endpoints

## Setup Instructions

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd ecommerce-discount-api
```

2. Install dependencies:
```bash
npm install
```

3. Run development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000)

### Running Tests
```bash
npm test
```

## API Documentation

### Cart APIs

#### 1. Add Item to Cart
**POST** `/api/cart/add`

Request:
```json
{
  "cartId": "optional-cart-id",
  "productId": "p1",
  "quantity": 2
}
```

Response:
```json
{
  "success": true,
  "cart": {
    "id": "cart-uuid",
    "items": [...],
    "createdAt": "2026-02-05T10:00:00.000Z"
  },
  "total": 1999.98
}
```

#### 2. Get Cart
**GET** `/api/cart/{cartId}`

Response:
```json
{
  "success": true,
  "cart": {...},
  "total": 2089.97
}
```

#### 3. Remove Item from Cart
**DELETE** `/api/cart/remove`

Request:
```json
{
  "cartId": "cart-uuid",
  "productId": "p1"
}
```

#### 4. Update Item Quantity
**PUT** `/api/cart/update`

Request:
```json
{
  "cartId": "cart-uuid",
  "productId": "p1",
  "quantity": 5
}
```

### Checkout API

#### Process Order
**POST** `/api/checkout`

Request:
```json
{
  "cartId": "cart-uuid",
  "discountCode": "DISCOUNT-ABC12345"
}
```

Response (Regular Order):
```json
{
  "success": true,
  "order": {
    "id": "order-uuid",
    "subtotal": 1999.98,
    "discount": 99.99,
    "total": 1899.99,
    "discountCode": "DISCOUNT-ABC12345"
  },
  "message": "Order placed successfully"
}
```

Response (Every 5th Order):
```json
{
  "success": true,
  "order": {...},
  "message": "Order placed successfully",
  "reward": {
    "message": "Congratulations! You've earned a 5% discount code for your next order!",
    "discountCode": "DISCOUNT-XYZ67890"
  }
}
```

### Admin APIs

#### 1. Get Statistics
**GET** `/api/admin/stats`

Response:
```json
{
  "success": true,
  "stats": {
    "totalItemsPurchased": 150,
    "totalRevenue": 12499.50,
    "totalDiscountCodes": 10,
    "totalDiscountsGiven": 624.98
  },
  "discountCodes": [...],
  "orders": [...]
}
```

#### 2. Generate Discount Code
**POST** `/api/admin/generate-discount`

Response:
```json
{
  "success": true,
  "discountCode": {
    "code": "DISCOUNT-ABC12345",
    "percentage": 5,
    "isUsed": false,
    "createdAt": "2026-02-05T10:00:00.000Z"
  },
  "message": "Discount code generated successfully"
}
```

## Available Products

| ID | Name | Price |
|-----|------|-------|
| p1 | Laptop | $1000.00 |
| p2 | Mouse | $29.99 |
| p3 | Keyboard | $79.99 |
| p4 | Monitor | $299.99 |
| p5 | Headphones | $149.99 |

## Business Rules

1. **Discount Generation**: Every 5th order automatically generates a 5% discount code
2. **Discount Usage**: Each code can only be used once
3. **Discount Application**: Applied at checkout, reduces total price by 5%
4. **Cart Management**: Items can be added, updated, or removed before checkout

## Project Structure
```
ecommerce-discount-api/
├── app/
│   ├── api/
│   │   ├── cart/
│   │   │   ├── add/route.ts
│   │   │   ├── remove/route.ts
│   │   │   ├── update/route.ts
│   │   │   └── route.ts
│   │   ├── checkout/route.ts
│   │   └── admin/
│   │       ├── stats/route.ts
│   │       └── generate-discount/route.ts
├── lib/
│   ├── types/index.ts
│   ├── store/data.ts
│   └── services/
│       ├── cartService.ts
│       ├── discountService.ts
│       ├── orderService.ts
│       └── adminService.ts
├── __tests__/
│   └── services/
│       ├── cartService.test.ts
│       └── discountService.test.ts
├── DECISIONS.md
└── README.md
```

## Testing

Run the test suite:
```bash
npm test
```

Watch mode:
```bash
npm run test:watch
```

## Future Enhancements

- [ ] Add persistent database (PostgreSQL/MongoDB)
- [ ] Implement user authentication
- [ ] Add product inventory management
- [ ] Create frontend UI
- [ ] Add payment gateway integration
- [ ] Implement order history per user
- [ ] Add email notifications for discount codes

## License

MIT