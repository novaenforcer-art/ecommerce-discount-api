# Design Decisions

This document outlines the key architectural and implementation decisions made during the development of the e-commerce discount API.

---

## Decision 1: Next.js with App Router for Backend API

**Context:** 
Needed to choose a backend framework to implement RESTful APIs for cart management, checkout, and admin functionality.

**Options Considered:**
- **Option A**: Express.js standalone server
- **Option B**: Next.js with App Router
- **Option C**: NestJS framework

**Choice:** Next.js with App Router

**Why:** 
- **Rapid Development**: Next.js provides built-in routing with minimal boilerplate
- **TypeScript Integration**: First-class TypeScript support out of the box
- **Future Scalability**: Easy to add frontend components later without restructuring
- **API Routes**: Simple file-based routing in `app/api/` directory
- **Trade-offs**: Slightly more overhead than Express, but gains developer experience and potential for full-stack expansion
- **Constraint**: Assignment allows any tech stack; Next.js balances simplicity with professional standards

---

## Decision 2: In-Memory Storage with Map & Arrays

**Context:**
Needed to implement data storage for carts, orders, and discount codes without setting up a database.

**Options Considered:**
- **Option A**: Plain JavaScript objects (`{}`)
- **Option B**: ES6 Map for key-value storage + Arrays for ordered data
- **Option C**: Simple file-based JSON storage

**Choice:** ES6 Map for carts/discounts + Arrays for orders

**Why:**
- **Type Safety**: Maps provide better TypeScript integration than plain objects
- **Performance**: O(1) lookups for carts and discount codes
- **Data Integrity**: Maps prevent prototype pollution issues
- **Order Preservation**: Arrays maintain order sequence for calculating "nth order"
- **Trade-offs**: Data lost on server restart (acceptable for this assignment)
- **Future Consideration**: Easy migration path to Redis or database with minimal code changes

---

## Decision 3: Service Layer Architecture

**Context:**
Needed to organize business logic separate from API route handlers.

**Options Considered:**
- **Option A**: Business logic directly in API routes
- **Option B**: Service layer pattern with dedicated service classes
- **Option C**: Repository pattern with additional abstraction

**Choice:** Service layer pattern with static methods

**Why:**
- **Separation of Concerns**: API routes handle HTTP, services handle business logic
- **Testability**: Services can be unit tested without HTTP mocking
- **Reusability**: Same service methods can be called from multiple routes
- **Maintainability**: Business rules centralized in one place
- **Trade-offs**: Static methods instead of instances (simpler for this scale, easier to migrate later)
- **Code Quality**: Follows SOLID principles, particularly Single Responsibility

---

## Decision 4: Discount Code Generation on 5th Order (Automatic vs Manual)

**Context:**
Needed to decide when and how discount codes are generated - automatically after checkout or manually by admin.

**Options Considered:**
- **Option A**: Generate discount code during checkout if nth order condition met
- **Option B**: Admin manually generates codes after reviewing orders
- **Option C**: Background job checks and generates codes periodically

**Choice:** Automatic generation during checkout + Manual admin override

**Why:**
- **User Experience**: Instant gratification - customer gets reward immediately
- **Simplicity**: No background jobs or cron needed for assignment scope
- **Flexibility**: Admin can still manually generate codes if needed
- **Business Logic**: Satisfies "every 5th order gets a discount" requirement clearly
- **Trade-offs**: Tight coupling of reward and checkout (acceptable for this feature)
- **Future Enhancement**: Could extract to event-driven system with webhooks

---

## Decision 5: Discount Code Validation at Checkout (Not Cart)

**Context:**
Needed to decide where to validate discount codes - when added to cart or during checkout.

**Options Considered:**
- **Option A**: Validate discount code when user adds it to cart
- **Option B**: Validate discount code only at checkout
- **Option C**: Validate at cart and re-validate at checkout

**Choice:** Validate only at checkout

**Why:**
- **Data Consistency**: Prevents race conditions where code becomes invalid between cart and checkout
- **Security**: Single point of validation reduces attack surface
- **User Flow**: Common e-commerce pattern - apply discount at final step
- **Simplicity**: Less state management (don't store discount in cart)
- **Trade-offs**: User doesn't see discounted price until checkout (could improve UX)
- **Business Rule**: One-time use codes enforced at transaction time

---

## Decision 6: UUID for Entity IDs

**Context:**
Needed to generate unique identifiers for carts, orders, and discount codes.

**Options Considered:**
- **Option A**: Auto-incrementing integers
- **Option B**: UUIDs (v4)
- **Option C**: Timestamp-based IDs

**Choice:** UUIDs (v4)

**Why:**
- **Global Uniqueness**: No collision risk across distributed systems (future-proof)
- **Security**: Non-sequential IDs prevent enumeration attacks
- **Stateless**: No need to maintain counters in memory
- **Industry Standard**: Common practice for RESTful APIs
- **Trade-offs**: Longer IDs (36 characters) vs integers, but acceptable for modern systems
- **Library**: Using `uuid` package - well-maintained and lightweight

---

## Decision 7: Error Handling with Try-Catch and HTTP Status Codes

**Context:**
Needed consistent error handling across all API endpoints.

**Options Considered:**
- **Option A**: Let errors bubble up, minimal handling
- **Option B**: Try-catch in each route with proper HTTP status codes
- **Option C**: Global error handling middleware

**Choice:** Try-catch blocks with specific HTTP status codes

**Why:**
- **Clear API Contracts**: 400 for client errors, 404 for not found, 500 for server errors
- **Developer Experience**: Consistent error response format `{ error: "message" }`
- **Debugging**: Caught errors provide meaningful messages
- **REST Best Practices**: Proper use of HTTP semantics
- **Trade-offs**: Some code duplication (could be DRYed with middleware later)
- **Simplicity**: Clear, explicit handling without magic middleware

---

## Additional Decisions Worth Mentioning

### Decision 8: TypeScript Strict Mode
- Enabled strict type checking for compile-time safety
- Prevents common runtime errors
- Better IDE autocomplete and refactoring

### Decision 9: Testing Strategy
- Unit tests for services (business logic)
- No integration tests for this scope (time constraint)
- Jest chosen for familiarity and Next.js ecosystem support

### Decision 10: No Authentication/Authorization
- Assignment doesn't require user auth
- Admin endpoints are public (would add auth in production)
- Simplifies implementation while focusing on core logic