"use client";

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { CountdownTimer } from '@/components/ui/CountdownTimer';

export const HeroSection: React.FC = () => {
  const router = useRouter();
  const { isAuthenticated } = useAuth();

  // Target date hardcoded to 90 days from now
  const targetDate = new Date();
  targetDate.setDate(targetDate.getDate() + 90);

  const handlePreOrder = (e: React.MouseEvent) => {
    e.preventDefault();
    if (!isAuthenticated) {
      router.push('/login');
      return;
    }
    router.push('/products/prod_anim_001');
  };

  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      {/* Restored Neon Background System - Hero Specific */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        {/* Cyan Blob NW */}
        <div className="absolute -top-[10%] -left-[10%] w-[600px] h-[600px] bg-primary/15 rounded-full blur-[120px] mix-blend-screen opacity-60" />
        {/* Purple Blob SE */}
        <div className="absolute -bottom-[10%] -right-[10%] w-[600px] h-[600px] bg-accent/15 rounded-full blur-[120px] mix-blend-screen opacity-60" />
        {/* Soft Gold Highlight Center */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-gold/5 rounded-full blur-[150px] mix-blend-screen opacity-30" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10 grid lg:grid-cols-2 gap-12 items-stretch">
        {/* Left Content */}
        <div className="flex flex-col items-start justify-center pt-20 lg:pt-0">
          <div className="font-mono text-primary text-xs sm:text-sm uppercase tracking-widest mb-4 font-bold">
            NEW PRE-ORDER · ESTREAM (SHIBUYA SCRAMBLE) · 1/7 SCALE
          </div>
          
          <h1 className="font-display font-black text-5xl sm:text-6xl lg:text-[80px] leading-[0.9] text-text mb-2 tracking-tight">
            DOMAIN EXPANSION
          </h1>
          <h2 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-primary drop-shadow-glow-cyan mb-6">
            MEGUMI FUSHIGURO
          </h2>
          
          <p className="font-mono text-muted text-sm sm:text-base border-l-2 border-primary pl-4 mb-10">
            Jujutsu Kaisen · ₱14,500 · Est. Delivery Oct 2024
          </p>

          <div className="mb-10">
            <div className="text-xs font-mono text-text uppercase tracking-widest mb-3 opacity-60">Pre-Order Window Closes In</div>
            <CountdownTimer targetDate={targetDate} />
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
            <button 
              onClick={handlePreOrder}
              className="w-full sm:w-auto px-7 py-3 bg-primary hover:bg-accent text-bg font-display font-black text-base rounded-full shadow-glow-cyan hover:shadow-glow-magenta transition-all duration-300 active:scale-95 uppercase tracking-tight"
              suppressHydrationWarning={true}
            >
              Pre-Order_Now
            </button>
            <Link 
              href="/products" 
              className="w-full sm:w-auto px-7 py-3 border border-white/10 text-text font-display font-black text-base uppercase rounded-full hover:border-primary hover:bg-surface transition-all duration-300 text-center"
            >
              View_All_Products
            </Link>
          </div>
        </div>

        {/* Right Content / Image Area */}
        <div className="relative flex items-center justify-center pointer-events-none min-h-[400px] lg:min-h-0 py-12">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/30 via-transparent to-transparent opacity-50" />
          <Image 
            src="/images/products/megumi_hero.jpg" 
            alt="Megumi Fushiguro Figure"
            width={500}
            height={700}
            priority
            className="w-full max-w-[84%] lg:max-w-[500px] max-h-[84vh] object-contain filter drop-shadow-2xl relative z-10 animate-in slide-in-from-right-10 fade-in duration-1000"
          />
        </div>
      </div>
    </section>
  );
};
