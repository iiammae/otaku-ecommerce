"use client";

import React from 'react';
import { useRouter } from 'next/navigation';
import { ProductCondition, ReleaseStatus, Rarity_Tier as RarityTier, BlindBox } from '@/types';
import { formatPrice } from '@/lib/utils/formatPrice';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';

// Note: Fixing typo in RarityTier if needed, but I'll stick to what I defined in types/index.ts
// I defined RarityTier as enum.

interface BlindBoxCardProps {
  box: BlindBox;
  onOpen?: (box: BlindBox) => void;
}

export const BlindBoxCard: React.FC<BlindBoxCardProps> = ({ box, onOpen }) => {
  const { addToCart } = useCart();
  const { isAuthenticated } = useAuth();
  const router = useRouter();

  const handleAddToCart = (e?: React.MouseEvent) => {
    if (e) {
      e.stopPropagation();
      e.preventDefault();
    }
    
    if (!isAuthenticated) return router.push('/login');

    addToCart({
      id: box.id,
      name: box.seriesName + " (Blind Box)",
      franchise: box.franchise,
      manufacturer: "OtakuBox",
      scale: null,
      material: null,
      height: null,
      sculptor: null,
      releaseDate: null,
      condition: ProductCondition.NEW_SEALED,
      status: ReleaseStatus.IN_STOCK,
      rarity: RarityTier.COMMON,
      price: box.price,
      depositAmount: null,
      balanceAmount: null,
      imageUrl: box.boxImageUrl.replace('/src/assets/', '/'),
      thumbnails: [box.boxImageUrl.replace('/src/assets/', '/')],
      series: box.seriesName,
      license: null,
      isBlindBox: true,
      blindBoxData: box
    });
  };

  return (
    <div className="w-full shrink-0 group relative cursor-pointer">
      <div className="absolute inset-x-0 -bottom-8 h-8 bg-black/40 blur-xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
      <div 
        className="relative glass-panel rounded-2xl overflow-hidden transition-all duration-500 group-hover:-translate-y-4 group-hover:shadow-[0_20px_50px_rgba(83,221,252,0.3)]"
        onClick={() => {
          if (!isAuthenticated) return router.push('/login');
          onOpen ? onOpen(box) : handleAddToCart()
        }}
      >
        <div className="aspect-square relative overflow-hidden bg-white/5 border-b border-white/5 p-4 flex items-center justify-center">
           <img 
              src={box.boxImageUrl.replace('/src/assets/', '/')} 
              alt={box.seriesName}
              className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-110 drop-shadow-2xl"
              onError={(e) => { (e.target as HTMLImageElement).src = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9IiMxMTEiLz48dGV4dCB4PSI1MCUiIHk9IjUwJSIgZmlsbD0iIzMzMyIgZG9taW5hbnQtYmFzZWxpbmU9Im1pZGRsZSIgdGV4dC1hbmNob3I9Im1pZGRsZSI+Qk9YPC90ZXh0Pjwvc3ZnPg==' }}
            />
        </div>
        
        <div className="p-6 space-y-4">
          <div>
            <h4 className="font-display font-bold text-xl text-text line-clamp-1">{box.seriesName}</h4>
            <p className="text-gold font-mono text-xs font-bold mt-1 uppercase">
               {box.totalFigures} FIGURES + {box.hasSecret ? '1 SECRET ✦' : '0 HIDDEN'}
            </p>
          </div>
          
          <div className="flex justify-between items-end">
             <div className="text-2xl font-mono font-bold text-text">{formatPrice(box.price)}</div>
             <button 
               onClick={handleAddToCart}
               className="px-6 py-2 border border-primary text-primary font-bold text-xs rounded-full uppercase hover:bg-primary hover:text-bg transition-all duration-300 pointer-events-auto"
             >
               Open Now ▸
             </button>
          </div>
        </div>
      </div>
    </div>
  );
};
