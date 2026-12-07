// Coupon handling. Coupons are stored as whole percentages (e.g. 10 = 10%).
export function applyCoupon(subtotal, coupon) {
  if (!coupon) return subtotal;
  const pct = coupon.percent / 100;
  return subtotal - subtotal * pct;
}
