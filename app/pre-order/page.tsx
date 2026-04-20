"use client";

import React, { useMemo, Suspense } from 'react';
import { useQuery } from '@tanstack/react-query';
import { productService } from '@/lib/services/productService';
import { formatPrice } from '@/lib/utils/formatPrice';
import { useRouter, useSearchParams } from 'next/navigation';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import { SidebarFilters } from '@/components/features/products/SidebarFilters';
import Link from 'next/link';

function PreOrdersContent() {
  const { data: preOrders, isLoading } = useQuery({
    queryKey: ['products', 'pre-orders', 'all'],
    queryFn: productService.getOpenPreOrders
  });

  const { addToCart } = useCart();
  const { isAuthenticated } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();
  
  const franchiseFilter = searchParams.get('franchise');
  const maxPriceFilter = searchParams.get('maxPrice') ? Number(searchParams.get('maxPrice')) : Infinity;

  const filteredPreOrders = useMemo(() => {
    if (!preOrders) return [];
    
    let filtered = preOrders;
    
    if (franchiseFilter) {
      filtered = filtered.filter(p => {
        const pFranchise = p.franchise?.toLowerCase() || '';
        const filterStr = franchiseFilter.toLowerCase();
        return pFranchise.includes(filterStr);
      });
    }

    if (maxPriceFilter < 15000) {
      filtered = filtered.filter(p => p.price <= maxPriceFilter);
    }
    
    return filtered;
  }, [preOrders, franchiseFilter, maxPriceFilter]);

  return (
    <div className="min-h-screen pt-24 pb-20 max-w-[1600px] w-full mx-auto font-body text-text">
      {/* Cinematic Pre-Order Banner (Reduced Height) */}
      <section className="relative w-full mx-auto overflow-hidden min-h-[320px] mb-12 flex items-center p-8 sm:p-12 lg:p-16 rounded-3xl border border-white/5 bg-black shadow-2xl">
        {/* Cinematic Background Image Container */}
        <div 
          className="absolute inset-0 z-0" 
          style={{ 
            backgroundImage: `url('/images/preorder_hero_bg.png')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center 25%'
          }}
        />
        
        {/* Progressive Gradient Overlays and Film Grain Mask */}
        <div className="absolute inset-0 bg-gradient-to-r from-bg via-bg/85 to-transparent z-10"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-bg via-transparent to-transparent z-10 opacity-60"></div>
        <div className="absolute inset-0 z-10 opacity-[0.03] pointer-events-none" style={{ backgroundImage: "url('data:image/svg+xml,%3Csvg viewBox=\"0 0 200 200\" xmlns=\"http://www.w3.org/2000/svg\"%3E%3Cfilter id=\"noiseFilter\"%3E%3CfeTurbulence type=\"fractalNoise\" baseFrequency=\"0.65\" numOctaves=\"3\" stitchTiles=\"stitch\"/%3E%3C/filter%3E%3Crect width=\"100%25\" height=\"100%25\" filter=\"url(%23noiseFilter)\"/%3E%3C/svg%3E')" }}></div>

        <div className="relative z-20 max-w-4xl space-y-12">
          {/* Status Badge */}
          <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-surface-lowest/40 border border-white/10 backdrop-blur-xl">
            <span className="font-mono font-bold text-text/90 text-[10px] tracking-[0.3em] uppercase">STATUS: LIVE TRANSMISSION</span>
          </div>
          
          <div className="space-y-6">
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-display font-black tracking-tighter text-text leading-[0.85] uppercase select-none">
              OPEN PRE <br/>
              ORDERS
            </h1>
            <h3 className="font-display font-bold text-xl sm:text-2xl text-muted tracking-[0.15em] uppercase opacity-60">予約受付中</h3>
          </div>

          <p className="max-w-xl font-body text-lg sm:text-xl text-text/50 leading-snug tracking-tight">
            Secure the most anticipated 1/7 scale release of the decade. <span className="text-primary font-bold shadow-glow-cyan/20">Gojo Satoru: Infinite Void Edition</span> now entering reservation phase.
          </p>
        </div>
      </section>

      <div className="flex flex-col lg:flex-row gap-12 px-6 sm:px-12">
        {/* Sidebar Filters */}
        <SidebarFilters />

        <section className="flex-1">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-y-16 gap-x-8 pb-20">
            {isLoading ? (
               Array.from({ length: 9 }).map((_, i) => (
                 <div key={`po-skeleton-${i}`} className="h-[500px] glass-panel bg-surface/20 animate-pulse rounded-2xl" />
               ))
            ) : (
              filteredPreOrders.map((item) => (
                <div key={item.id} className="group relative bg-surface/40 backdrop-blur-md rounded-2xl overflow-hidden border border-white/10 hover:border-primary/30 transition-all duration-500 shadow-xl">
                  <div className="absolute top-4 left-4 z-20">
                    <span className="px-3 py-1 bg-primary text-bg font-display font-black text-[10px] tracking-widest uppercase rounded-md shadow-glow-cyan">Pre-Order</span>
                  </div>

                  <Link href={`/products/${item.id}`} className="block h-[350px] relative overflow-hidden bg-black/20">
                     <img
                       src={item.imageUrl}
                       alt={item.name}
                       className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                     />
                     <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent opacity-60" />
                  </Link>

                  <div className="p-8 space-y-6">
                    <div>
                      <p className="text-primary text-[10px] font-mono font-black tracking-[0.2em] uppercase mb-2">{item.franchise}</p>
                      <Link href={`/products/${item.id}`} className="font-display font-bold text-xl leading-tight group-hover:text-primary transition-colors line-clamp-2 uppercase">
                         {item.name}
                      </Link>
                    </div>
                    
                    <div className="flex justify-between items-end">
                      <div className="space-y-1">
                        <p className="font-mono text-primary text-2xl font-black tracking-tighter">{formatPrice(item.price)}</p>
                        <p className="font-mono text-[9px] text-muted uppercase tracking-widest">Deposit: <span className="text-text font-bold">{formatPrice(item.depositAmount || 0)}</span></p>
                      </div>
                      <div className="text-right">
                         <p className="font-mono text-[9px] text-muted uppercase tracking-widest">Est. Release</p>
                         <p className="font-mono text-xs text-text font-bold uppercase">{item.releaseDate}</p>
                      </div>
                    </div>
                    
                    <div className="space-y-3">
                       <div className="flex justify-between text-[9px] font-mono font-black uppercase tracking-widest">
                          <span className="text-muted">Reservation Progress</span>
                          <span className="text-primary">92 / 120</span>
                       </div>
                       <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden p-[1px]">
                          <div className="h-full bg-primary rounded-full shadow-[0_0_10px_rgba(83,221,252,0.5)]" style={{ width: '76%' }}></div>
                       </div>
                    </div>

                       <button
                          onClick={(e) => {
                            e.preventDefault();
                            if (!isAuthenticated) return router.push('/login');
                            addToCart(item);
                            router.push('/cart');
                          }}
                          className="w-full py-4 rounded-full border border-primary/20 bg-primary/5 font-display font-black uppercase tracking-[0.2em] text-[10px] hover:bg-primary hover:text-bg transition-all active:scale-[0.98] shadow-xl"
                       >
                          RESERVE PROTOCOL
                       </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>
      </div>
    </div>
  );
}

export default function PreOrdersPage() {
  return (
    <Suspense fallback={<div className="min-h-screen pt-24 text-center font-mono">Loading Reservations...</div>}>
      <PreOrdersContent />
    </Suspense>
  );
}
