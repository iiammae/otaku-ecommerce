"use client";

import React from 'react';
import { ShoppingCart, Eye, Heart, Share2, Info } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import { useAuth } from '@/context/AuthContext';
import { formatPrice } from '@/lib/utils/formatPrice';
import { Product } from '@/types';

interface ProductCardProps {
  product: Product | null;
  isLoading?: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, isLoading }) => {
  const router = useRouter();
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { isAuthenticated } = useAuth();

  const handleAction = (callback: () => void) => {
    if (!isAuthenticated) {
      router.push('/login');
      return;
    }
    callback();
  };

  if (isLoading || !product) {
    return (
      <div className="w-[280px] h-[420px] glass-panel p-4 flex flex-col animate-pulse">
        <div className="w-full aspect-[4/5] bg-surface-container rounded-sm mb-4" />
        <div className="h-4 w-3/4 bg-surface-container rounded mb-2" />
        <div className="h-4 w-1/2 bg-surface-container rounded" />
      </div>
    );
  }

  const isPreOrder = product.status === 'PRE_ORDER' || product.status === 'UPCOMING';
  const inWishlist = isAuthenticated && isInWishlist(product.id);

  return (
    <div className="group relative w-[280px] h-[480px] flex flex-col glass-panel overflow-hidden transition-all duration-500 hover:scale-[1.02] hover:border-primary/50">
      {/* Product Image Wrapper */}
      <div className="relative aspect-[4/5] overflow-hidden bg-black/20">
        <Image 
          src={product.imageUrl.replace('/src/assets/', '/')} 
          alt={product.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition-transform duration-700 group-hover:scale-110"
        />
        
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {isPreOrder && (
            <span className="px-3 py-1 bg-gold text-bg font-mono text-[10px] font-black uppercase tracking-widest shadow-glow-gold rounded-none">
              Pre-Order
            </span>
          )}
          {product.status === 'SOLD_OUT' && (
            <span className="px-3 py-1 bg-dim text-text font-mono text-[10px] font-black uppercase tracking-widest rounded-none">
              Sold Out
            </span>
          )}
        </div>

        {/* Action Overlay */}
        <div className="absolute inset-0 bg-bg/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3 backdrop-blur-[2px] z-20">
          <button 
            onClick={() => handleAction(() => toggleWishlist(product))}
            className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${inWishlist ? 'bg-accent text-white shadow-glow-magenta' : 'bg-bg text-text hover:bg-accent hover:text-white'}`}
          >
            <Heart size={18} fill={inWishlist ? "currentColor" : "none"} />
          </button>
          <Link 
            href={`/products/${product.id}`}
            className="w-10 h-10 bg-bg text-text rounded-full flex items-center justify-center hover:bg-primary hover:text-bg transition-all"
          >
            <Eye size={18} />
          </Link>
          <button className="w-10 h-10 bg-bg text-text rounded-full flex items-center justify-center hover:bg-gold hover:text-bg transition-all">
            <Share2 size={18} />
          </button>
        </div>
      </div>

      {/* Product Info */}
      <div className="p-4 flex flex-col flex-grow bg-bg/80 backdrop-blur-md border-t border-border/30">
        <div className="flex flex-col gap-1 mb-3">
          <span className="font-mono text-[10px] text-primary uppercase tracking-[0.2em] font-bold">
            {product.manufacturer}
          </span>
          <h3 className="font-display font-black text-sm lg:text-base text-text leading-tight line-clamp-2 h-10 group-hover:text-primary transition-colors">
            {product.name}
          </h3>
          <span className="text-[10px] text-muted font-body uppercase tracking-wider">
            {product.franchise}
          </span>
        </div>

        <div className="mt-auto flex items-end justify-between">
          <div className="flex flex-col">
            <span className="text-[10px] text-dim font-mono uppercase">Current Price</span>
            <span className="font-mono text-lg font-black text-text tracking-tighter shadow-inner">
              {formatPrice(product.price)}
            </span>
          </div>
          
          <button 
            onClick={() => handleAction(() => addToCart(product))}
            disabled={product.status === 'SOLD_OUT'}
            className="h-10 px-4 bg-primary text-bg rounded-full font-mono text-xs font-bold uppercase tracking-widest hover:bg-accent transition-all flex items-center gap-2 group/btn disabled:opacity-50 disabled:grayscale shadow-glow-cyan hover:shadow-glow-magenta"
          >
            <ShoppingCart size={14} className="group-hover/btn:scale-110 transition-transform" />
            Add
          </button>
        </div>
      </div>
      
      {/* Decorative Corner */}
      <div className="absolute top-0 right-0 w-8 h-8 pointer-events-none">
        <div className="absolute top-0 right-0 border-t-2 border-r-2 border-primary/20 w-4 h-4" />
      </div>
    </div>
  );
};
