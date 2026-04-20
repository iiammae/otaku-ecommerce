"use client";

import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { productService } from '@/lib/services/productService';
import { BlindBoxCard } from '@/components/features/vault/BlindBoxCard';

export const BlindBoxAlleySection: React.FC = () => {
  const { data: blindBoxes, isLoading } = useQuery({
    queryKey: ['blind-boxes', 'all'],
    queryFn: productService.getBlindBoxes
  });

  return (
    <section className="py-20 relative before:content-[''] before:absolute before:inset-0 before:bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] before:from-accent/5 before:via-transparent before:to-transparent before:pointer-events-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-12 relative z-10">
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-text mb-2 drop-shadow-lg">BLIND BOX ALLEY ブラインドボックス</h2>
          <p className="font-body italic text-muted text-lg">What will you pull?</p>
        </div>

        <div className="relative pb-6">
          <div className="flex overflow-x-auto gap-6 pb-12 pt-8 snap-x snap-mandatory styled-scrollbar">
            {isLoading && (
               Array.from({ length: 4 }).map((_, i) => (
                 <div key={`skeleton-box-${i}`} className="w-[260px] h-[380px] glass-panel animate-pulse shrink-0 rounded-2xl" />
               ))
            )}
            
            {!isLoading && blindBoxes?.map((box) => (
              <div key={box.id} className="snap-center shrink-0 w-[260px]">
                <BlindBoxCard box={box} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
