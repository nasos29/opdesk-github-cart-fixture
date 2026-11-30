// Greek VAT 24%, rounded to whole euros.
export const VAT_RATE = 0.24;
export function addVat(net) {
  return Math.round(net * (1 + VAT_RATE));
}
