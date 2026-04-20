"use client";

import React from 'react';
import { RarityBadge } from '@/components/ui/RarityBadge';
import { RarityTier } from '@/types';
import { Check, SlidersHorizontal } from 'lucide-react';
import { useSearchParams, useRouter, usePathname } from 'next/navigation';

export const SidebarFilters: React.FC = () => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  
  const currentCategory = searchParams.get('category');
  const currentFranchise = searchParams.get('franchise');

  const updateParams = (newParams: URLSearchParams) => {
    router.push(`${pathname}?${newParams.toString()}`, { scroll: false });
  };

  const toggleCategory = (category: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (currentCategory === category) {
      params.delete('category');
    } else {
      params.set('category', category);
    }
    updateParams(params);
  };

  const toggleFranchise = (franchise: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (currentFranchise === franchise) {
      params.delete('franchise');
    } else {
      params.set('franchise', franchise);
    }
    updateParams(params);
  };

  const getFranchiseClass = (franchise: string) => {
    return currentFranchise === franchise 
      ? "px-3 py-1 bg-primary text-bg rounded-full text-[10px] font-mono font-bold cursor-pointer transition-all"
      : "px-3 py-1 bg-surface rounded-full text-[10px] font-mono text-text border border-border cursor-pointer hover:bg-primary/20 hover:border-primary transition-all";
  };

  const getCategoryClass = (category: string) => {
    return currentCategory === category
      ? "w-5 h-5 rounded border border-primary flex items-center justify-center transition-all bg-primary"
      : "w-5 h-5 rounded border border-border group-hover:border-primary flex items-center justify-center transition-all bg-bg";
  };

  const maxPrice = searchParams.get('maxPrice') || '15000';

  return (
    <aside className="hidden lg:flex flex-col w-[280px] sticky top-20 h-[calc(100vh-120px)] ml-8 glass-panel rounded-lg overflow-y-auto no-scrollbar">
      <div className="p-6 space-y-8">
        {/* Filters Header */}
        <div className="flex items-center justify-between">
          <h3 className="font-display font-bold text-lg text-primary tracking-tight">FILTERS</h3>
          <SlidersHorizontal size={16} className="text-muted cursor-pointer hover:text-white transition-colors" />
        </div>

        {/* Price Range */}
        <section>
          <div className="flex justify-between items-end mb-4">
            <h4 className="font-display text-xs font-bold uppercase tracking-widest text-muted">Max Price</h4>
            <span className="font-mono text-xs text-primary font-bold">₱{Number(maxPrice).toLocaleString()}</span>
          </div>
          <div className="px-2">
            <input 
              type="range" 
              min="0" 
              max="15000" 
              step="500"
              value={maxPrice}
              onChange={(e) => {
                const params = new URLSearchParams(searchParams.toString());
                params.set('maxPrice', e.target.value);
                updateParams(params);
              }}
              className="w-full h-1 bg-surface rounded-full appearance-none cursor-pointer accent-primary outline-none"
              style={{
                 background: `linear-gradient(to right, var(--clr-primary) ${Number(maxPrice) / 150}%, var(--clr-surface) ${Number(maxPrice) / 150}%)`
              }}
            />
            <div className="flex justify-between mt-4 font-mono text-xs text-primaryDim">
              <span>₱0</span>
              <span>₱15,000+</span>
            </div>
          </div>
        </section>

        {/* Category */}
        <section>
          <h4 className="font-display text-xs font-bold uppercase tracking-widest text-muted mb-4">Category</h4>
          <div className="space-y-3">
            {[
              { id: 'Scale Figure', label: 'Scale Figures' },
              { id: 'Nendoroid', label: 'Nendoroids' },
              { id: 'Figure', label: 'Action Figures' },
              { id: 'Manga', label: 'Manga' }
            ].map((cat) => (
              <label 
                key={cat.id}
                onClick={() => toggleCategory(cat.id)}
                className="flex items-center space-x-3 cursor-pointer group"
              >
                <div className={getCategoryClass(cat.id)}>
                  <Check size={14} className={currentCategory === cat.id ? "text-bg" : "text-primary opacity-0 group-hover:opacity-100"} />
                </div>
                <span className={`text-sm transition-colors ${currentCategory === cat.id ? 'text-primary font-bold' : 'text-text'}`}>
                  {cat.label}
                </span>
              </label>
            ))}
          </div>
        </section>

        {/* Franchise */}
        <section>
          <h4 className="font-display text-xs font-bold uppercase tracking-widest text-muted mb-4">Franchise</h4>
          <div className="flex flex-wrap gap-2">
            <span onClick={() => toggleFranchise('Demon Slayer')} className={getFranchiseClass('Demon Slayer')}>Demon Slayer</span>
            <span onClick={() => toggleFranchise('Naruto')} className={getFranchiseClass('Naruto')}>Naruto</span>
            <span onClick={() => toggleFranchise('One Piece')} className={getFranchiseClass('One Piece')}>One Piece</span>
            <span onClick={() => toggleFranchise('Evangelion')} className={getFranchiseClass('Evangelion')}>Evangelion</span>
          </div>
        </section>

        {/* Manufacturer */}
        <section>
          <h4 className="font-display text-xs font-bold uppercase tracking-widest text-muted mb-4">Manufacturer</h4>
          <select className="w-full bg-bg border border-border rounded-lg text-sm p-3 focus:outline-none focus:border-primary text-text font-mono">
            <option>Good Smile Company</option>
            <option>Bandai Spirits</option>
            <option>Kotobukiya</option>
            <option>Alter</option>
          </select>
        </section>

        {/* Rarity Tier */}
        <section>
          <h4 className="font-display text-xs font-bold uppercase tracking-widest text-muted mb-4">Rarity Tier</h4>
          <div className="space-y-4">
             <RarityBadge rarity={RarityTier.SECRET} />
             <RarityBadge rarity={RarityTier.RARE} />
             <RarityBadge rarity={RarityTier.COMMON} />
          </div>
        </section>
      </div>
    </aside>
  );
};
