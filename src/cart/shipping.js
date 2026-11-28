// Free shipping from 50 EUR (after coupon), otherwise flat 3.90.
export function shippingFor(subtotalAfterCoupon) {
  return subtotalAfterCoupon > 50 ? 0 : 3.9;
}
