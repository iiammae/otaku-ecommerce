import React, { Suspense } from 'react';
import { HeroSection } from '@/components/features/home/HeroSection';
import { NewArrivalsSection } from '@/components/features/home/NewArrivalsSection';
import { LimitedDropBanner } from '@/components/features/home/LimitedDropBanner';
import { BlindBoxAlleySection } from '@/components/features/home/BlindBoxAlleySection';
import { TrendingUniversesSection } from '@/components/features/home/TrendingUniversesSection';
import { PreOrderSpotlightSection } from '@/components/features/home/PreOrderSpotlightSection';
import { ShopBySeries } from '@/components/features/shop/ShopBySeries';
import { NewsletterSection } from '@/components/features/home/NewsletterSection';

/**
 * OtakuBox Landing Page (Next.js 16 Server Page)
 */
export default function HomePage() {
  return (
    <div className="flex flex-col w-full overflow-hidden">
      <HeroSection />
      <NewArrivalsSection />
      <LimitedDropBanner />
      <BlindBoxAlleySection />
      <TrendingUniversesSection />
      <PreOrderSpotlightSection />
      <Suspense fallback={<div className="h-40 animate-pulse bg-white/5 mx-auto max-w-7xl rounded-xl" />}>
        <ShopBySeries />
      </Suspense>
      <NewsletterSection />
    </div>
  );
}
