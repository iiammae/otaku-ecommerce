"use client";

import React, { useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { productService } from '@/lib/services/productService';
import { SidebarFilters } from './SidebarFilters';
import { ProductCard } from './ProductCard';
import { LayoutGrid, List } from 'lucide-react';
import { useSearchParams } from 'next/navigation';

export const ProductsContainer: React.FC = () => {
  const searchParams = useSearchParams();
  const query = searchParams.get('q')?.toLowerCase() || '';
  const franchiseFilter = searchParams.get('franchise')?.toLowerCase() || '';
  const seriesSlug = searchParams.get('series')?.toLowerCase() || '';
  const filterParam = searchParams.get('filter') || '';
  const categoryFilter = searchParams.get('category');
  const maxPriceFilter = searchParams.get('maxPrice') ? Number(searchParams.get('maxPrice')) : Infinity;

  // Map URL slugs from TrendingUniversesSection to actual franchise names in product data
  const SERIES_SLUG_MAP: Record<string, string> = {
    'one-piece': 'one piece',
    'demon-slayer': 'demon slayer',
    'naruto': 'naruto',
    'evangelion': 'evangelion',
  };
  const resolvedSeriesFilter = seriesSlug ? (SERIES_SLUG_MAP[seriesSlug] ?? seriesSlug) : '';

  const { data: allProducts, isLoading } = useQuery({
    queryKey: ['products', 'catalog'],
    queryFn: productService.getAllProducts
  });

  const products = useMemo(() => {
    if (!allProducts) return [];
    let filtered = allProducts;

    if (filterParam === 'new_arrivals') {
      const inStock = allProducts.filter(p => p.status === 'IN_STOCK');
      filtered = [...inStock].reverse().slice(0, 8);
    }

    if (query) {
      filtered = filtered.filter(p => p.name.toLowerCase().includes(query) || p.franchise.toLowerCase().includes(query));
    }

    if (franchiseFilter) {
      filtered = filtered.filter(p => p.franchise.toLowerCase().includes(franchiseFilter));
    }

    if (categoryFilter) {
      filtered = filtered.filter(p => p.series === categoryFilter);
    }

    if (resolvedSeriesFilter) {
      filtered = filtered.filter(p => p.franchise.toLowerCase().includes(resolvedSeriesFilter));
    }

    if (maxPriceFilter < 15000) {
      filtered = filtered.filter(p => p.price <= maxPriceFilter);
    }

    return filtered;
  }, [allProducts, query, franchiseFilter, categoryFilter, resolvedSeriesFilter, filterParam, maxPriceFilter]);

  const activeFilterLabel = useMemo(() => {
    if (filterParam === 'new_arrivals') return 'New Arrivals';
    if (categoryFilter) return categoryFilter;
    if (franchiseFilter) return franchiseFilter;
    if (seriesSlug) return seriesSlug.replace('-', ' ');
    return 'All Products';
  }, [filterParam, franchiseFilter, categoryFilter, seriesSlug]);

  return (
    <div className="flex min-h-[calc(100vh-80px)] pt-6 pb-20 max-w-[1600px] w-full mx-auto">
      <SidebarFilters />

      <section className="flex-1 px-4 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6 glass-panel p-6 rounded-lg">
          <div>
            <h1 className="font-display text-3xl sm:text-4xl font-black text-text tracking-tighter mb-2">CATALOG TERMINAL</h1>
            <p className="font-mono text-xs sm:text-sm text-primary uppercase tracking-widest">
              Showing <span className="font-bold">{products?.length || 0}</span> items in &ldquo;{activeFilterLabel}&rdquo;
            </p>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center bg-surface rounded-full p-1 border border-border">
              <button className="p-2 rounded-full bg-primary text-bg shadow-glow-cyan">
                <LayoutGrid size={16} />
              </button>
              <button className="p-2 rounded-full text-muted hover:text-text transition-colors">
                <List size={16} />
              </button>
            </div>
            
            <select className="bg-surface border border-border rounded-full px-6 py-2 text-xs sm:text-sm font-display font-bold focus:outline-none focus:border-primary text-text uppercase tracking-tight">
              <option className="bg-bg text-text">Newest Arrivals</option>
              <option className="bg-bg text-text">Price: Low to High</option>
              <option className="bg-bg text-text">Price: High to Low</option>
              <option className="bg-bg text-text">Most Popular</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-16">
          {isLoading ? (
            Array.from({ length: 8 }).map((_, i) => (
              <div key={`skel-${i}`} className="h-[400px] rounded-lg bg-surface animate-pulse" />
            ))
          ) : (
            products?.map(product => (
               <ProductCard key={product.id} product={product} />
            ))
          )}
        </div>

        {!isLoading && (
          <div className="flex justify-center items-center gap-2">
            <button className="w-10 h-10 flex items-center justify-center rounded-lg border border-border text-muted hover:border-primary hover:text-primary transition-all">
              &lt;
            </button>
            <button className="w-10 h-10 flex items-center justify-center rounded-lg bg-primary text-bg font-mono font-bold shadow-glow-cyan">1</button>
            <button className="w-10 h-10 flex items-center justify-center rounded-lg border border-border text-text hover:border-primary hover:text-primary transition-all font-mono">2</button>
            <button className="w-10 h-10 flex items-center justify-center rounded-lg border border-border text-text hover:border-primary hover:text-primary transition-all font-mono">3</button>
            <span className="px-2 text-muted">...</span>
            <button className="w-10 h-10 flex items-center justify-center rounded-lg border border-border text-text hover:border-primary hover:text-primary transition-all font-mono">16</button>
            <button className="w-10 h-10 flex items-center justify-center rounded-lg border border-border text-muted hover:border-primary hover:text-primary transition-all">
               &gt;
            </button>
          </div>
        )}
      </section>
    </div>
  );
};
