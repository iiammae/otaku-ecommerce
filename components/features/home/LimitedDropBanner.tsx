"use client";

import React, { useState, useEffect } from 'react';
import { useCountdown } from '@/hooks/useCountdown';
import { useCart } from '@/context/CartContext';
import { useRouter } from 'next/navigation';
import { ProductCondition, ReleaseStatus, RarityTier, Product } from '@/types';
import { useAuth } from '@/context/AuthContext';
import { toast } from 'react-hot-toast';

// The featured limited-drop product
const LIMITED_DROP_PRODUCT: Product = {
  id: 'limited_asuka_01',
  name: '1/4 Scale Asuka Langley — Test Plugsuit Ver.',
  franchise: 'Evangelion',
  manufacturer: 'Kotobukiya',
  scale: '1/4',
  material: 'PVC & ABS',
  height: '400mm',
  sculptor: 'Unknown',
  releaseDate: 'Limited — Now',
  condition: ProductCondition.NEW_SEALED,
  status: ReleaseStatus.IN_STOCK,
  rarity: RarityTier.SECRET,
  price: 28500,
  depositAmount: null,
  balanceAmount: null,
  imageUrl: '/images/banners2.png',
  thumbnails: ['/images/banners2.png'],
  series: 'Evangelion',
  license: 'Official',
};

export const LimitedDropBanner: React.FC = () => {
  const [stock, setStock] = useState(23);
  const { addToCart } = useCart();
  const { isAuthenticated } = useAuth();
  const router = useRouter();
  
  // ... existing targetDate logic ...
  const [targetDate] = useState(() => {
    const d = new Date();
    d.setHours(d.getHours() + 2);
    return d;
  });
  const { hours, minutes, seconds } = useCountdown(targetDate);

  useEffect(() => {
    const minTime = 30000;
    const maxTime = 120000;
    let timerId: ReturnType<typeof setTimeout>;

    const decrementStock = () => {
      setStock(prev => (prev <= 1 ? 1 : prev - 1));
      const nextTime = Math.random() * (maxTime - minTime) + minTime;
      timerId = setTimeout(decrementStock, nextTime);
    };

    timerId = setTimeout(decrementStock, Math.random() * (maxTime - minTime) + minTime);
    return () => clearTimeout(timerId);
  }, []);

  const progressPercent = Math.max(0, Math.min(100, (stock / 100) * 100));

  const handleSecureNow = () => {
    if (!isAuthenticated) {
      toast.error('Identity authentication required. Redirecting to terminal.');
      router.push('/login');
      return;
    }
    addToCart(LIMITED_DROP_PRODUCT);
    toast.success('Rarity asset secured. Proceeding to checkout.');
    router.push('/cart');
  };

  return (
    <div className="w-full bg-surface border-y border-gold/40 relative overflow-hidden backdrop-blur-md">
      <div className="absolute inset-0 bg-gradient-to-r from-gold-dim via-transparent to-accent-dim pointer-events-none" />
      <div className="absolute -left-32 top-0 w-96 h-full bg-gold-glow blur-[100px] pointer-events-none" />
      <div className="absolute -right-32 bottom-0 w-96 h-full border-accent-glow blur-[100px] pointer-events-none" />

      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_20%,transparent_100%)]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 relative z-10 flex flex-col md:flex-row items-center justify-between gap-8 h-full">
        <div className="flex-1 relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-gold/10 border border-gold/30 rounded-full mb-4">
            <span className="w-2 h-2 rounded-full bg-gold animate-pulse shadow-glow-gold"></span>
            <span className="text-gold font-mono text-xs font-bold tracking-widest uppercase">EVA-02 PRODUCTION</span>
          </div>
          <h2 className="font-display font-black text-4xl sm:text-5xl text-white tracking-tighter mb-2 transform -skew-x-6">
            LIMITED <span className="text-gold drop-shadow-glow-gold">DROP</span>
          </h2>
          <p className="font-mono text-sm sm:text-base text-gray-400 tracking-wide mt-3 max-w-sm">
            1/4 Scale Asuka Langley <span className="text-gold"> (Test Plugsuit Ver.)</span>
          </p>
        </div>

        <div className="hidden lg:block absolute left-1/2 top-[50%] -translate-x-1/2 -translate-y-1/2 w-[280px] h-[360px] z-20 pointer-events-auto group mt-2">
          <div className="absolute inset-0 bg-gold/20 rounded-2xl blur-3xl transform group-hover:scale-110 transition-transform duration-700 pointer-events-none"></div>
          <img
            src="/images/banners2.png"
            alt="Evangelion Limited Drop — Asuka Langley"
            className="w-full h-full object-contain rounded-2xl border border-gold/30 shadow-glow-gold transition-all duration-500 ease-out group-hover:scale-105 group-hover:-translate-y-2 group-hover:border-gold/60 relative z-10 bg-black/20"
            onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
          />
          <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/20 pointer-events-none z-20 transition-all duration-500 group-hover:ring-white/40"></div>
          <div className="absolute -top-4 -left-4 w-8 h-8 border-t-2 border-l-2 border-gold/80 pointer-events-none z-30 transition-transform duration-500 group-hover:-translate-x-2 group-hover:-translate-y-2 opacity-50 group-hover:opacity-100"></div>
          <div className="absolute -bottom-4 -right-4 w-8 h-8 border-b-2 border-r-2 border-accent/80 pointer-events-none z-30 transition-transform duration-500 group-hover:translate-x-2 group-hover:translate-y-2 opacity-50 group-hover:opacity-100"></div>
        </div>

        <div className="flex-1 flex flex-col items-end w-full md:w-auto relative z-10">
          <div className="font-mono text-gold mb-2 text-sm md:text-base font-bold flex items-center gap-2">
            STOCK <span className="text-white text-lg">{stock.toString().padStart(3, '0')}</span> REMAINING
          </div>

          <div className="w-full max-w-[280px] h-2 bg-black/60 rounded-full mb-6 overflow-hidden border border-gold/20 backdrop-blur-sm">
            <div
              className="h-full bg-gradient-to-r from-accent via-gold to-gold shadow-glow-gold transition-all duration-1000 ease-out rounded-full relative"
              style={{ width: `${progressPercent}%` }}
            >
              <div className="absolute right-0 top-0 bottom-0 w-6 bg-white/60 blur-[3px] animate-pulse"></div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-end sm:items-center gap-6 justify-end w-full max-w-[320px]">
            <div className="flex flex-col items-end sm:items-start text-right sm:text-left">
              <span className="font-mono text-[10px] text-gray-500 uppercase tracking-widest mb-1.5 block">Time Remaining</span>
              <div className="font-mono text-xl font-bold tracking-widest flex gap-1">
                <span className="bg-black/40 text-white px-2 py-1 rounded border border-white/10 shadow-inner">{hours.toString().padStart(2, '0')}</span><span className="py-1 text-gold/50">:</span>
                <span className="bg-black/40 text-white px-2 py-1 rounded border border-white/10 shadow-inner">{minutes.toString().padStart(2, '0')}</span><span className="py-1 text-gold/50">:</span>
                <span className="bg-black/40 text-gold px-2 py-1 rounded border border-gold/50 shadow-inner animate-[pulse_1s_ease-in-out_infinite]">{seconds.toString().padStart(2, '0')}</span>
              </div>
            </div>

            <button
              onClick={handleSecureNow}
              className="mt-4 sm:mt-0 w-full sm:w-auto overflow-hidden px-8 py-3.5 bg-accent text-bg font-bold font-mono text-sm tracking-wider uppercase rounded hover:bg-white hover:scale-105 active:scale-95 transition-all shadow-glow-magenta hover:shadow-glow-cyan text-center group border border-accent/50 cursor-pointer"
              suppressHydrationWarning={true}
            >
              SECURE NOW
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
