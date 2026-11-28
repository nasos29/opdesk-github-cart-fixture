import { calculateLineTotal } from "../../checkout-total.js";
import { applyCoupon } from "./discount.js";
import { addVat } from "./vat.js";
import { shippingFor } from "./shipping.js";

export function cartTotal(lines, coupon) {
  const subtotal = lines.reduce((s, l) => s + calculateLineTotal(l.price, l.qty), 0);
  const afterCoupon = applyCoupon(subtotal, coupon);
  const shipping = shippingFor(afterCoupon);
  const gross = addVat(afterCoupon) + shipping;
  return Math.round(gross * 100) / 100;
}
