# OpDesk GitHub fixture

Intentional bug in `checkout-total.js`: `calculateLineTotal(10, 2)` returns `10` instead of `20`.

Used for OpDesk agency GitHub diagnosis + repair E2E.

## Cart totals (v2)
`src/cart/total.js` computes the checkout total: line totals, coupon (percent), VAT 24% and shipping
(free from 50 EUR after coupon). Run `npm test`.
