import React from 'react';
import type { Franchise } from '@/lib/repositories/productRepository';
import Link from 'next/link';

interface FranchiseTileProps {
  franchise: Franchise | null;
  isLoading?: boolean;
}

/** 
 * Card for an anime franchise routing to /shop?franchise={id}
 */
export const FranchiseTile: React.FC<FranchiseTileProps> = ({ franchise, isLoading }) => {
  if (isLoading || !franchise) {
    return (
      <div className="h-40 glass-panel animate-pulse flex items-center justify-center relative overflow-hidden group">
        <div className="absolute inset-0 bg-white/5" />
      </div>
    );
  }

  return (
    <Link 
      href={`/shop?franchise=${franchise.id}`}
      className="h-40 glass-panel flex flex-col justify-end p-4 relative overflow-hidden group transition-all duration-300 hover:-translate-y-1 hover:border-borderHover lg:h-48"
    >
      <div 
        className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110 opacity-40 blur-[2px]"
        style={{ backgroundImage: `url(${franchise.coverImageUrl}), linear-gradient(var(--clr-bg), var(--clr-bg))` }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/80 to-transparent" />
      
      <div className="relative z-10">
        <span className="text-[10px] font-mono text-muted group-hover:text-primary transition-colors">{franchise.nameJp}</span>
        <h3 className="font-display font-bold text-xl md:text-2xl text-text leading-tight mt-1">{franchise.name}</h3>
        <p className="font-mono text-xs text-muted mt-2">{franchise.itemCount} items</p>
      </div>
    </Link>
  );
};
