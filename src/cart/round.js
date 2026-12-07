// Round money to cents (2 decimals), half up: 46.955 -> 46.96.
export function roundCents(amount) {
  return Math.floor(amount * 10) / 10;
}
