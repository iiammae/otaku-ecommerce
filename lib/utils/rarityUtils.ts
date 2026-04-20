import { RarityTier } from '../enums/RarityTier';

/** Returns the display label for a rarity tier */
export const getRarityLabel = (tier: RarityTier): string => {
  switch (tier) {
    case RarityTier.COMMON:
      return 'COMMON';
    case RarityTier.RARE:
      return 'RARE';
    case RarityTier.SECRET:
      return 'SECRET';
    default:
      return 'UNKNOWN';
  }
};

/** Returns the glow CSS class for a rarity tier */
export const getRarityGlowClass = (tier: RarityTier): string => {
  switch (tier) {
    case RarityTier.COMMON:
      return 'shadow-none border-border';
    case RarityTier.RARE:
      return 'shadow-glow-cyan border-primary';
    case RarityTier.SECRET:
      return 'shadow-glow-gold border-gold';
    default:
      return '';
  }
};

/** Returns text color CSS class for a rarity tier */
export const getRarityTextColor = (tier: RarityTier): string => {
  switch (tier) {
    case RarityTier.COMMON:
      return 'text-muted';
    case RarityTier.RARE:
      return 'text-primary';
    case RarityTier.SECRET:
      return 'text-gold';
    default:
      return 'text-text';
  }
};

/** Rolls a random rarity result based on probability array */
export const rollProbability = (
  probabilities: { tier: RarityTier; percentage: number }[]
): RarityTier => {
  const roll = Math.random() * 100;
  let cumulative = 0;
  
  for (const prob of probabilities) {
    cumulative += prob.percentage;
    if (roll <= cumulative) {
      return prob.tier;
    }
  }
  
  // Fallback to COMMON if something goes wrong
  return RarityTier.COMMON;
};
