// src/utils/formatPrice.ts
/** Formats a number as Philippine Peso currency */
export const formatPrice = (amount: number): string =>
  `₱${amount.toLocaleString('en-PH')}`;
