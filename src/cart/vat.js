// Greek VAT 24%, rounded to cents.
export const VAT_RATE = 24;
export function addVat(net) {
  return Math.round(net * (1 + VAT_RATE / 100) * 100) / 100;
}
