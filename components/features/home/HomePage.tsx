import React from 'react';
import { HeroSection } from './HeroSection';
import { NewArrivalsSection } from './NewArrivalsSection';
import { LimitedDropBanner } from './LimitedDropBanner';
import { BlindBoxAlleySection } from './BlindBoxAlleySection';
import { TrendingUniversesSection } from './TrendingUniversesSection';
import { PreOrderSpotlightSection } from './PreOrderSpotlightSection';
import { CollectorShowcaseSection } from './CollectorShowcaseSection';
import { NewsletterSection } from './NewsletterSection';
import { ShopBySeries } from '../shop/ShopBySeries';

/**
 * OtakuBox Landing Page
 * Composes all the individual sections built for the homepage.
 */
export const HomePage: React.FC = () => {
  return (
    <div className="flex flex-col w-full overflow-hidden">
      <HeroSection />
      <NewArrivalsSection />
      <LimitedDropBanner />
      <BlindBoxAlleySection />
      <TrendingUniversesSection />
      <PreOrderSpotlightSection />
      <ShopBySeries />
      <NewsletterSection />
    </div>
  );
};
