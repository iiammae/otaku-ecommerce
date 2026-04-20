"use client";

import React, { useMemo, Suspense } from 'react';
import { useQuery } from '@tanstack/react-query';
import { productService } from '@/lib/services/productService';
import { BlindBoxCard } from '@/components/features/vault/BlindBoxCard';
import { SidebarFilters } from '@/components/features/products/SidebarFilters';
import { useSearchParams } from 'next/navigation';

function BlindBoxesContent() {
  const { data: blindBoxes, isLoading } = useQuery({
    queryKey: ['blind-boxes', 'all-page'],
    queryFn: productService.getBlindBoxes
  });

  const searchParams = useSearchParams();
  const franchiseFilter = searchParams.get('franchise');
  const maxPriceFilter = searchParams.get('maxPrice') ? Number(searchParams.get('maxPrice')) : Infinity;

  const filteredBlindBoxes = useMemo(() => {
    if (!blindBoxes) return [];
    
    let filtered = blindBoxes;

    if (franchiseFilter) {
      filtered = filtered.filter(box => {
        const bFranchise = box.franchise?.toLowerCase() || '';
        const filterStr = franchiseFilter.toLowerCase();
        return bFranchise.includes(filterStr);
      });
    }

    if (maxPriceFilter < 15000) {
      filtered = filtered.filter(p => p.price <= maxPriceFilter);
    }
    
    return filtered;
  }, [blindBoxes, franchiseFilter, maxPriceFilter]);

  return (
    <div className="min-h-screen pt-24 pb-20 max-w-[1600px] w-full mx-auto font-body text-text">
      {/* Header Section */}
      <header className="mb-16 relative overflow-hidden px-6 sm:px-12">
         <div className="relative z-10">
            <h1 className="text-6xl md:text-8xl font-display font-black tracking-tighter text-text uppercase mb-4 leading-none">
               BLIND BOX ALLEY <br/>
               <span className="text-primary drop-shadow-glow-cyan text-4xl md:text-6xl">ブラインドボックス</span>
            </h1>
            <p className="text-muted font-sans text-xl max-w-xl">
               What will you pull? High-stakes mystery collections delivered straight from the Tokyo underground.
            </p>
         </div>
         <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 blur-[120px] rounded-full -mr-20 -mt-20 pointer-events-none"></div>
      </header>

      <div className="flex flex-col lg:flex-row gap-12 px-6 sm:px-12">
        {/* Sidebar Filters */}
        <SidebarFilters />

        <section className="flex-1 relative">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-y-16 gap-x-8 pb-20">
            {isLoading ? (
               Array.from({ length: 9 }).map((_, i) => (
                 <div key={`box-skeleton-${i}`} className="w-full h-96 bg-surface/20 animate-pulse rounded-2xl" />
               ))
            ) : (
              filteredBlindBoxes.map((box) => (
                <BlindBoxCard key={box.id} box={box} />
              ))
            )}
          </div>
        </section>
      </div>
    </div>
  );
}

export default function BlindBoxesPage() {
  return (
    <Suspense fallback={<div className="min-h-screen pt-24 text-center font-mono">Loading Alleyway...</div>}>
      <BlindBoxesContent />
    </Suspense>
  );
}
