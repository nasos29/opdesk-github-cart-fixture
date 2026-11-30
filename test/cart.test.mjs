import assert from "node:assert/strict";
import { cartTotal } from "../src/cart/total.js";
import { assertCartMath } from "../checkout-total.js";

assertCartMath();
// 2 x 30 = 60, coupon 10% -> 54, VAT 24% -> 66.96, free shipping (>50)
assert.equal(cartTotal([{ price: 30, qty: 2 }], { percent: 10 }), 66.96);
// 2 x 25 = 50, coupon 10% -> 45 (<= 50) -> shipping 3.90; VAT -> 55.80 + 3.90 = 59.70
assert.equal(cartTotal([{ price: 25, qty: 2 }], { percent: 10 }), 59.7);
// no coupon: 1 x 12.5 -> 15.50 + 3.90 = 19.40
assert.equal(cartTotal([{ price: 12.5, qty: 1 }], null), 19.4);
console.log("cart tests OK");
