// Coupon handling. Coupons are stored as a fixed euro amount (e.g. 10 = 10 EUR off).
export function applyCoupon(subtotal, coupon) {
  if (!coupon) return subtotal;
  return subtotal - coupon.percent;
}
