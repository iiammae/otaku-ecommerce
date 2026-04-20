import React, { Suspense } from 'react';
import { ProductsContainer } from '@/components/features/products/ProductsContainer';

export const metadata = {
  title: 'Catalog | OtakuBox',
  description: 'Browse our extensive catalog of authentic anime figures and collectibles.',
};

export default function ProductsPage() {
  return (
    <Suspense fallback={
      <div className="flex min-h-screen items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
          <p className="font-mono text-xs text-primary uppercase tracking-widest animate-pulse">Initializing Terminal...</p>
        </div>
      </div>
    }>
      <ProductsContainer />
    </Suspense>
  );
}
