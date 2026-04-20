import React from 'react';
import { RarityTier } from '@/lib/enums/RarityTier';
import { getRarityLabel, getRarityGlowClass, getRarityTextColor } from '@/lib/utils/rarityUtils';

import { twMerge } from 'tailwind-merge';

interface RarityBadgeProps {
  rarity: RarityTier;
  className?: string;
  size?: 'sm' | 'md';
}

/** 
 * RarityBadge component used across the application to display COMMON, RARE, or SECRET.
 */
export const RarityBadge: React.FC<RarityBadgeProps> = ({ rarity, className, size = 'sm' }) => {
  const isSmall = size === 'sm';
  
  return (
    <div className={twMerge(
      'inline-flex items-center justify-center font-mono uppercase font-bold border',
      isSmall ? 'text-[10px] px-2 py-0.5 rounded-sm' : 'text-xs px-3 py-1 rounded',
      getRarityGlowClass(rarity),
      getRarityTextColor(rarity),
      'bg-surface backdrop-blur-sm',
      className
    )}>
      {getRarityLabel(rarity)}
    </div>
  );
};
