"use client";

import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { productService } from '@/lib/services/productService';
import { formatPrice } from '@/lib/utils/formatPrice';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';

export const PreOrderSpotlightSection: React.FC = () => {
  const { data: preOrders, isLoading } = useQuery({
    queryKey: ['products', 'pre-orders'],
    queryFn: productService.getOpenPreOrders
  });

  const { addToCart } = useCart();
  const { isAuthenticated } = useAuth();
  const router = useRouter();

  // Limit to 3 for the spotlight section
  const spotlightItems = preOrders?.slice(0, 3);

  return (
    <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex items-end justify-between mb-10">
        <div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-text">OPEN PRE-ORDERS</h2>
        </div>
        <Link href="/products?status=PRE_ORDER" className="text-primary font-mono text-sm sm:text-base hover:text-white transition-colors underline-offset-4 hover:underline">
          View All →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {isLoading && (
           Array.from({ length: 3 }).map((_, i) => (
             <div key={`skeleton-po-${i}`} className="h-[400px] glass-panel animate-pulse" />
           ))
        )}

        {!isLoading && spotlightItems?.map((item) => (
          <div key={item.id} className="glass-panel flex flex-col relative group overflow-hidden transition-colors hover:border-gold/50">
            {/* Top Tag */}
            <div className="absolute top-4 left-4 z-20">
              <span className="bg-gold text-bg font-mono font-bold text-xs px-3 py-1 rounded-sm uppercase shadow-glow-gold">
                PRE-ORDER
              </span>
            </div>

             {/* Image */}
            <Link href={`/products/${item.id}`} className="block h-56 relative border-b border-white/5 overflow-hidden">
               <img 
                 src={item.imageUrl.replace('/src/assets/', '/')} 
                 alt={item.name} 
                 className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
               />
            </Link>

            {/* Content */}
            <div className="flex flex-col flex-1 p-5">
              <div className="font-mono text-[10px] text-muted mb-1 uppercase">{item.manufacturer} · {item.scale}</div>
              <Link href={`/products/${item.id}`} className="font-display font-bold text-lg leading-tight mb-4 group-hover:text-gold transition-colors line-clamp-2">
                {item.name}
              </Link>

              <div className="mt-auto">
                <div className="flex items-baseline justify-between mb-3 border-t border-border pt-4">
                  <div className="font-mono text-xl font-bold">{formatPrice(item.price)}</div>
                  <div className="text-xs text-muted font-mono bg-surface px-2 py-1 rounded-sm">
                    Deposit: <span className="text-gold font-bold">{formatPrice(item.depositAmount || 0)}</span>
                  </div>
                </div>

                <div className="mb-4">
                  <div className="flex justify-between text-[10px] font-mono text-muted mb-1">
                    <span>Reservations</span>
                    <span>68 of 100 reserved</span>
                  </div>
                  <div className="h-1.5 w-full bg-black/40 rounded-full overflow-hidden">
                    <div className="h-full bg-gold shadow-glow-gold w-[68%]" />
                  </div>
                </div>

                <div className="flex items-center justify-between mt-2">
                  <div className="font-mono text-[10px] text-muted">Releases {item.releaseDate}</div>
                  <button 
                    onClick={(e) => {
                      e.preventDefault();
                      if (!isAuthenticated) return router.push('/login');
                      addToCart(item);
                      router.push('/cart');
                    }}
                    className="px-5 py-2 border border-primary text-primary text-xs font-bold font-mono rounded-pill uppercase hover:bg-primary hover:text-bg transition-colors cursor-pointer z-20"
                  >
                    Reserve Now
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
