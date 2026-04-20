"use client";

import React, { useState, useEffect, useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { productService } from '@/lib/services/productService';
import { ProductCard } from './ProductCard';
import { RarityBadge } from '@/components/ui/RarityBadge';
import { Viewer360Modal } from './Viewer360Modal';
import { ChevronRight, Star, StarHalf, CreditCard, Heart, Box, ArrowLeft, ArrowRight, View } from 'lucide-react';
import { formatPrice } from '@/lib/utils/formatPrice';
import { ReleaseStatus } from '@/lib/enums/ReleaseStatus';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import { useAuth } from '@/context/AuthContext';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

interface ProductDetailContainerProps {
  id: string;
}

export const ProductDetailContainer: React.FC<ProductDetailContainerProps> = ({ id }) => {
  const router = useRouter();
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { isAuthenticated } = useAuth();

  const [activeImage, setActiveImage] = useState<string>('');
  const [is360Open, setIs360Open] = useState(false);

  const { data: product, isLoading, isError } = useQuery({
    queryKey: ['product', id],
    queryFn: () => productService.getProductById(id)
  });

  useEffect(() => {
    if (product) setActiveImage(product.imageUrl.replace('/src/assets/', '/'));
  }, [product]);

  const { data: relatedProducts } = useQuery({
    queryKey: ['products', 'related', product?.franchise, product?.id],
    queryFn: () => productService.getRelatedProducts(product!.franchise, product!.id),
    enabled: !!product
  });

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (isError || !product) {
    return (
      <div className="min-h-screen flex items-center justify-center font-mono">
        <div className="text-center">
          <h1 className="text-4xl text-accent mb-4">Product Not Found</h1>
          <Link href="/products" className="text-primary hover:underline">Return to Catalog</Link>
        </div>
      </div>
    );
  }

  const isPreOrder = product.status === ReleaseStatus.PRE_ORDER;
  const isSoldOut = product.status === ReleaseStatus.SOLD_OUT;
  const inWishlist = isInWishlist(product.id);
  const installment = (product.price / 3).toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 });

  return (
    <main className="max-w-[1440px] mx-auto px-6 lg:px-12 py-12">
      <div className="flex flex-col lg:flex-row gap-12 lg:items-start">
        
        {/* Left Section: Visuals */}
        <div className="w-full lg:w-[55%] space-y-6">
          <div className="relative group aspect-[4/5] rounded-xl overflow-hidden bg-surface border border-white/5 flex items-center justify-center">
            <div className="absolute inset-0 bg-primary/5 blur-[100px] pointer-events-none" />
            <img 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 relative z-10" 
              src={activeImage} 
              alt={product.name}
            />
            <button 
              onClick={() => setIs360Open(true)}
              className="absolute bottom-6 right-6 glass-panel py-3 px-6 rounded-full flex items-center gap-3 text-primary font-display font-bold tracking-wide uppercase hover:bg-white/10 transition-all active:scale-95 shadow-xl z-20 pointer-events-auto"
            >
              <View size={20} />
              View in 360
            </button>
            <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-bg/60 to-transparent z-10"></div>
          </div>
          
          <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
             <div 
               onClick={() => setActiveImage(product.imageUrl.replace('/src/assets/', '/'))}
               className={`flex-shrink-0 w-24 h-24 rounded-lg overflow-hidden border cursor-pointer bg-surface flex items-center justify-center p-2 transition-colors ${activeImage === product.imageUrl.replace('/src/assets/', '/') ? 'border-primary ring-4 ring-primary/10' : 'border-white/10 hover:border-primary/50'}`}
             >
               <img src={product.imageUrl.replace('/src/assets/', '/')} className="w-full h-full object-cover" alt="thumbnail main" />
             </div>
             {product.thumbnails?.map((thumb, index) => (
                <div 
                  key={index} 
                  onClick={() => setActiveImage(thumb.replace('/src/assets/', '/'))}
                  className={`flex-shrink-0 w-24 h-24 rounded-lg overflow-hidden border cursor-pointer bg-surface flex items-center justify-center p-2 transition-colors ${activeImage === thumb.replace('/src/assets/', '/') ? 'border-primary ring-4 ring-primary/10' : 'border-white/10 hover:border-primary/50'}`}
                >
                  <img src={thumb.replace('/src/assets/', '/')} className="w-full h-full object-cover" alt={`thumbnail ${index}`} />
                </div>
             ))}
          </div>
        </div>

        {/* Right Section: Details */}
        <div className="w-full lg:w-[45%] space-y-8">
          
          <div className="flex items-center gap-2 text-muted text-sm font-display uppercase tracking-widest">
            <Link href="/products" className="hover:text-primary transition-colors">Shop</Link>
            <ChevronRight size={14} />
            <Link href="/products" className="hover:text-primary transition-colors">Figures</Link>
            <ChevronRight size={14} />
            <span className="text-primaryDim">{product.franchise}</span>
          </div>

          <div className="space-y-4">
            <div className="flex flex-wrap gap-3 items-center">
              <span className="px-3 py-1 bg-surface text-xs font-bold text-muted rounded-full tracking-tighter uppercase border border-border">
                {product.manufacturer}
              </span>
              <span className="px-3 py-1 bg-primary/10 text-xs font-bold text-primary rounded-full tracking-tighter uppercase border border-primary/20">
                {product.franchise}
              </span>
              <RarityBadge rarity={product.rarity} />
            </div>
            <h1 className="text-4xl lg:text-5xl font-black font-display tracking-tighter leading-none text-text">
              {product.name.split('—').map((part, index) => (
                <React.Fragment key={index}>
                  {index === 0 ? part : <><span className="text-primary">—</span><span className="text-primary">{part}</span></>}
                </React.Fragment>
              ))}
            </h1>
            <div className="flex items-center gap-4">
              <div className="flex text-gold">
                <Star size={16} fill="currentColor" />
                <Star size={16} fill="currentColor" />
                <Star size={16} fill="currentColor" />
                <Star size={16} fill="currentColor" />
                <StarHalf size={16} fill="currentColor" />
              </div>
              <span className="text-muted text-sm font-mono">(4.9/5.0 — 128 Reviews)</span>
            </div>
          </div>

          <div className="p-8 rounded-lg glass-panel space-y-4 border border-border">
            <div className="flex items-baseline justify-between">
              <div className="text-4xl font-mono font-bold text-text">{formatPrice(product.price)}</div>
              {isPreOrder && (
                <div className="px-4 py-1.5 bg-gold/20 text-gold font-display font-black text-sm rounded-full animate-pulse tracking-widest uppercase">
                  PRE-ORDER
                </div>
              )}
            </div>
            <div className="text-sm text-muted flex items-center gap-2 font-mono">
              <CreditCard size={16} />
              Or 3 payments of ₱{installment} via Atome/BillEase
            </div>
            {isPreOrder && product.depositAmount && (
               <div className="border-t border-border mt-4 pt-4 text-sm font-mono flex justify-between">
                 <span className="text-muted">Required Deposit:</span>
                 <span className="text-gold font-bold">{formatPrice(product.depositAmount)}</span>
               </div>
            )}
          </div>

          <div className="space-y-6">
            <div className="flex gap-4">
              <button 
                onClick={() => isAuthenticated ? addToCart(product) : router.push('/login')}
                disabled={isSoldOut}
                className="flex-1 h-16 bg-primary hover:bg-accent text-bg font-display font-black text-lg rounded-full shadow-glow-cyan hover:shadow-glow-magenta transition-all duration-300 active:scale-95 uppercase tracking-tight disabled:bg-surface disabled:text-muted disabled:shadow-none"
              >
                {isSoldOut ? 'Sold Out' : (isPreOrder ? 'Reserve Now' : 'Add to Cart')}
              </button>
              <button 
                onClick={() => toggleWishlist(product)}
                className={`w-16 h-16 flex items-center justify-center border rounded-full transition-all active:scale-90 ${inWishlist ? 'border-accent text-accent bg-accent/10' : 'border-white/10 text-text hover:bg-white/5'}`}
              >
                <Heart size={24} fill={inWishlist ? "currentColor" : "none"} />
              </button>
            </div>

            <div className="flex items-center justify-between p-5 rounded-lg border border-border bg-surface">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                  <Box size={20} />
                </div>
                <div>
                  <div className="font-bold font-display uppercase text-sm text-text">Hold in Warehouse</div>
                  <div className="text-xs text-muted">Ship later with other items to save shipping costs.</div>
                </div>
              </div>
              <button className="w-12 h-6 rounded-full bg-bg relative p-1 flex items-center justify-start border border-border">
                <div className="w-4 h-4 bg-white/20 rounded-full"></div>
              </button>
            </div>
          </div>

          <div className="space-y-6">
            <div className="flex border-b border-border overflow-x-auto scrollbar-hide">
              <button className="px-6 py-3 text-sm font-display font-bold uppercase tracking-widest text-muted border-b-2 border-transparent hover:text-text transition-all whitespace-nowrap">Details</button>
              <button className="px-6 py-3 text-sm font-display font-bold uppercase tracking-widest text-primary border-b-2 border-primary whitespace-nowrap">Specs</button>
              <button className="px-6 py-3 text-sm font-display font-bold uppercase tracking-widest text-muted border-b-2 border-transparent hover:text-text transition-all whitespace-nowrap">Shipping</button>
              <button className="px-6 py-3 text-sm font-display font-bold uppercase tracking-widest text-muted border-b-2 border-transparent hover:text-text transition-all whitespace-nowrap">Odds</button>
            </div>
            
            <div className="space-y-4 font-mono text-sm">
              <div className="flex justify-between py-3 border-b border-border">
                <span className="text-muted uppercase">Manufacturer</span>
                <span className="text-text font-bold">{product.manufacturer}</span>
              </div>
              <div className="flex justify-between py-3 border-b border-border">
                <span className="text-muted uppercase">Scale</span>
                <span className="text-text font-bold">{product.scale || 'Non-scale'}</span>
              </div>
              <div className="flex justify-between py-3 border-b border-border">
                <span className="text-muted uppercase">Material</span>
                <span className="text-text font-bold">{product.material || 'PVC/ABS'}</span>
              </div>
              <div className="flex justify-between py-3 border-b border-border">
                <span className="text-muted uppercase">Release Date</span>
                <span className="text-text font-bold">{product.releaseDate}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <section className="mt-24 space-y-8">
        <div className="flex justify-between items-end mb-8">
          <h2 className="text-3xl font-black font-display tracking-tighter uppercase text-text">
            From the <span className="text-primary">Same Series</span>
          </h2>
          <div className="flex gap-2">
            <button className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted hover:text-primary hover:border-primary transition-all">
              <ArrowLeft size={20} />
            </button>
            <button className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted hover:text-primary hover:border-primary transition-all">
              <ArrowRight size={20} />
            </button>
          </div>
        </div>
        
        <div className="flex gap-6 overflow-x-auto pb-8 scrollbar-hide py-4 px-2 -mx-2">
          {relatedProducts?.map((item) => (
             <ProductCard key={`related-${item.id}`} product={item} />
          ))}
        </div>
      </section>

      <Viewer360Modal 
        isOpen={is360Open} 
        onClose={() => setIs360Open(false)} 
        imageUrl={activeImage} 
      />
    </main>
  );
};
