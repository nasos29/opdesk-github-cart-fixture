// Shipping: 3.90 when over 50 EUR (after coupon), free otherwise.
export function shippingFor(subtotalAfterCoupon) {
  return subtotalAfterCoupon > 50 ? 3.9 : 0;
}
