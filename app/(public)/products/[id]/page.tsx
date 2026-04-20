import React from 'react';
import { ProductDetailContainer } from '@/components/features/products/ProductDetailContainer';
import { productService } from '@/lib/services/productService';
import { Metadata } from 'next';

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const product = await productService.getProductById(id);
  
  return {
    title: product ? `${product.name} | OtakuBox` : 'Product Detail | OtakuBox',
    description: product ? `Order your ${product.name} at OtakuBox. Authentic ${product.franchise} collectibles.` : 'Authentic anime collectibles at OtakuBox.',
  };
}

export default async function ProductPage({ params }: PageProps) {
  const { id } = await params;
  
  return (
    <ProductDetailContainer id={id} />
  );
}
