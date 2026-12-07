import { calculateLineTotal } from "../../checkout-total.js";
import { applyCoupon } from "./discount.js";
import { addVat } from "./vat.js";
import { shippingFor } from "./shipping.js";

export function cartTotal(lines, coupon) {
  const subtotal = lines.reduce((s, l) => s + calculateLineTotal(l.price, l.qty), 0);
  const afterCoupon = applyCoupon(subtotal, coupon);
  const shipping = shippingFor(afterCoupon);
  return Math.round((addVat(afterCoupon) + shipping) * 100) / 100;
}

import { redeemGiftCard } from "./giftcard.js";
import { roundCents } from "./round.js";

// Amount to pay after the gift card, and what stays on the card.
export function payableTotal(lines, coupon, giftCard) {
  const { payable, remaining } = redeemGiftCard(cartTotal(lines, coupon), giftCard);
  return { payable: roundCents(payable), remaining: roundCents(remaining) };
}
