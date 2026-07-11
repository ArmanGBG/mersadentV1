---
Task ID: cart-order-address-apis
Agent: API route creator
Task: Create Cart, Order, Address, and Admin Order API routes

Files Created:
1. `/src/app/api/cart/route.ts` - GET: Get/create active cart with product details
2. `/src/app/api/cart/add/route.ts` - POST: Add product to cart with price snapshot
3. `/src/app/api/cart/update/route.ts` - PUT: Update item quantity (delete if 0)
4. `/src/app/api/cart/remove/route.ts` - POST: Remove cart item
5. `/src/app/api/cart/clear/route.ts` - POST: Clear all cart items
6. `/src/app/api/orders/route.ts` - GET: List user orders; POST: Create order from cart
7. `/src/app/api/orders/[id]/route.ts` - GET: Single order detail
8. `/src/app/api/addresses/route.ts` - GET: List addresses; POST: Create address
9. `/src/app/api/addresses/[id]/route.ts` - PUT: Update address; DELETE: Delete address
10. `/src/app/api/admin/orders/route.ts` - GET: Paginated admin order list
11. `/src/app/api/admin/orders/[id]/route.ts` - GET: Order detail; PUT: Update status

Key Design Decisions:
- Cart routes return formatted items with: id, productId, productName, brandName, currentPrice, priceAtAdd, quantity, image
- priceAtAdd captures the discounted price at the time of adding (not original price)
- Order number format: MRS-YYMMDDHHmm-NNN (date-based + sequential)
- Order creation uses Prisma transaction to ensure atomicity
- Cart is marked "converted" after order creation
- Online payment returns null paymentUrl (Zarinpal integration planned)
- COD orders get paymentStatus "cod_pending"
- Address default management: creating/updating with isDefault unsets others
- Admin order list supports: status filter, search (orderNumber/shippingName/shippingPhone), pagination
- Admin status update validates against: pending, confirmed, shipped, delivered, cancelled