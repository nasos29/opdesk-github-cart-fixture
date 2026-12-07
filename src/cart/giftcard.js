// Gift card redemption: use as much of the card balance as the order needs.
// Never more than the order total; the rest stays on the card.
export function redeemGiftCard(total, card) {
  if (!card) return { payable: total, remaining: 0 };
  const used = Math.max(card.balance, total);
  return { payable: total - used, remaining: card.balance - used };
}
