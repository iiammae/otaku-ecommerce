"use client";

import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { productService } from '@/lib/services/productService';
import { ProductCard } from '@/components/features/products/ProductCard';
import Link from 'next/link';

export const NewArrivalsSection: React.FC = () => {
  const { data: newArrivals, isLoading, error } = useQuery({
    queryKey: ['products', 'new-arrivals'],
    queryFn: productService.getNewArrivals
  });

  return (
    <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex items-end justify-between mb-8">
        <div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-text">NEW ARRIVALS</h2>
        </div>
        <Link href="/products?filter=new_arrivals" className="text-primary font-mono text-sm sm:text-base hover:text-white transition-colors underline-offset-4 hover:underline">
          View All →
        </Link>
      </div>

      <div className="flex overflow-x-auto pb-8 gap-6 -mx-4 px-4 sm:mx-0 sm:px-0 styled-scrollbar snap-x snap-mandatory">
        {isLoading && (
          Array.from({ length: 6 }).map((_, i) => (
            <div key={`skeleton-${i}`} className="snap-start self-stretch">
              <ProductCard product={null} isLoading={true} />
            </div>
          ))
        )}
        
        {error && (
          <div className="w-full p-8 glass-panel text-center text-accent">
            Failed to load new arrivals.
          </div>
        )}

        {!isLoading && newArrivals?.map((product) => (
          <div key={product.id} className="snap-start self-stretch">
            <ProductCard product={product} />
          </div>
        ))}
      </div>
    </section>
  );
};
