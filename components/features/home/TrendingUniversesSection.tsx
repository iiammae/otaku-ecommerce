import React from 'react';
import Link from 'next/link';

// Map each franchise to the franchise name exactly as stored in product data
const CUSTOM_TRENDING = [
  {
    id: 'one-piece',
    franchiseParam: 'One Piece',
    name: 'ONE PIECE',
    itemsAvailable: '348 ITEMS AVAILABLE',
    img: '/images/one_piece.jpg',
    containerClass: 'col-span-12 md:col-span-7 relative overflow-hidden rounded-2xl group cursor-pointer border border-transparent hover:border-primary/50 transition-colors',
    titleClass: 'font-display text-5xl font-black text-white mb-2 tracking-tighter drop-shadow-md transform group-hover:-translate-y-1 transition-transform',
    descClass: 'text-primary font-mono text-sm tracking-widest uppercase opacity-80 group-hover:opacity-100 transition-opacity',
    bottomPadding: 'bottom-10 left-10'
  },
  {
    id: 'demon-slayer',
    franchiseParam: 'Demon Slayer',
    name: 'DEMON SLAYER',
    itemsAvailable: '112 ITEMS AVAILABLE',
    img: '/images/demon_slayer.jpg',
    containerClass: 'col-span-12 md:col-span-5 relative overflow-hidden rounded-2xl group cursor-pointer border border-transparent hover:border-secondary/50 transition-colors',
    titleClass: 'font-display text-4xl font-black text-white mb-2 tracking-tighter drop-shadow-md transform group-hover:-translate-y-1 transition-transform',
    descClass: 'text-secondary font-mono text-sm tracking-widest uppercase opacity-80 group-hover:opacity-100 transition-opacity',
    bottomPadding: 'bottom-10 left-10'
  },
  {
    id: 'naruto',
    franchiseParam: 'Naruto',
    name: 'NARUTO',
    itemsAvailable: '',
    img: '/images/naruto.jpg',
    containerClass: 'col-span-12 md:col-span-4 relative overflow-hidden rounded-2xl group cursor-pointer border border-transparent hover:border-white/20 transition-colors',
    titleClass: 'font-display text-3xl font-black text-white tracking-tighter drop-shadow-md transform group-hover:-translate-y-1 transition-transform',
    descClass: '',
    bottomPadding: 'bottom-8 left-8'
  },
  {
    id: 'evangelion',
    franchiseParam: 'Evangelion',
    name: 'EVANGELION',
    itemsAvailable: '',
    img: '/images/evangelion.jpg',
    containerClass: 'col-span-12 md:col-span-8 relative overflow-hidden rounded-2xl group cursor-pointer border border-transparent hover:border-white/20 transition-colors',
    titleClass: 'font-display text-3xl font-black text-white tracking-tighter drop-shadow-md transform group-hover:-translate-y-1 transition-transform',
    descClass: '',
    bottomPadding: 'bottom-8 left-8'
  }
];

export const TrendingUniversesSection: React.FC = () => {
  return (
    <section className="py-24 bg-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="font-display font-black text-3xl sm:text-4xl text-text mb-12 uppercase tracking-tighter">
          SHOP BY POPULAR SERIES
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 h-[700px]">
          {CUSTOM_TRENDING.map((franchise) => (
            <Link
              key={franchise.id}
              href={`/products?franchise=${encodeURIComponent(franchise.franchiseParam)}`}
              className={franchise.containerClass}
            >
              <img 
                 src={franchise.img} 
                 alt={franchise.name} 
                 className="absolute inset-0 w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-1000" 
               />
               <div className="absolute inset-0 bg-gradient-to-t from-bg/90 via-bg/20 to-transparent opacity-90 transition-opacity group-hover:opacity-75"></div>
               <div className={`absolute ${franchise.bottomPadding} pr-8`}>
                  <h3 className={franchise.titleClass}>{franchise.name}</h3>
                  {franchise.itemsAvailable && (
                    <p className={franchise.descClass}>{franchise.itemsAvailable}</p>
                  )}
               </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
