import assert from "node:assert/strict";
import { payableTotal } from "../src/cart/total.js";

// cart 2 x 30, coupon 10% -> 66.96 (see cart.test.mjs)
const lines = [{ price: 30, qty: 2 }];
assert.deepEqual(payableTotal(lines, { percent: 10 }, null), { payable: 66.96, remaining: 0 });
// gift card 20 -> pay 46.96, card empty
assert.deepEqual(payableTotal(lines, { percent: 10 }, { balance: 20 }), { payable: 46.96, remaining: 0 });
// gift card 100 -> pay 0, 33.04 stays on the card
assert.deepEqual(payableTotal(lines, { percent: 10 }, { balance: 100 }), { payable: 0, remaining: 33.04 });
console.log("giftcard tests OK");
