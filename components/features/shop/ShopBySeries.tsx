"use client";

import React, { useRef, useEffect, useCallback } from 'react';
import { useSearchParams, useRouter, usePathname } from 'next/navigation';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const SERIES_LIST = [
  { name: 'Frieren',            col: 0, row: 0 },
  { name: 'Dandadan',           col: 1, row: 0 },
  { name: 'Apothecary Diaries', col: 2, row: 0 },
  { name: 'Attack on Titan',    col: 0, row: 1 },
  { name: 'Berserk',            col: 1, row: 1 },
  { name: 'Naruto',             col: 2, row: 1 },
  { name: 'Mobile Suit Gundam', col: 0, row: 2 },
  { name: 'Dress-Up Darling',   col: 1, row: 2 },
  { name: 'Mushoku Tensei',     col: 2, row: 2 },
  { name: 'NieR:Automata',      col: 0, row: 3 },
];

const GRID_COLS = 3;
const GRID_ROWS = 6;
const LOGO_SRC = '/images/series-logos.webp';
const DOUBLED_LIST = [...SERIES_LIST, ...SERIES_LIST];
const SPEED = 0.45;

export const ShopBySeries: React.FC = () => {
  const trackRef = useRef<HTMLDivElement>(null);
  const canvasRefs = useRef<(HTMLCanvasElement | null)[]>([]);
  const animationRef = useRef<number | null>(null);
  const positionRef = useRef(0);
  const isPausedRef = useRef(false);

  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const activeFranchise = searchParams.get('franchise');

  const sliceLogos = useCallback(() => {
    const img = new Image();
    img.src = LOGO_SRC;
    img.onload = () => {
      const cellW = img.naturalWidth / GRID_COLS;
      const cellH = img.naturalHeight / GRID_ROWS;
      const pad = Math.floor(cellW * 0.04);
      canvasRefs.current.forEach((canvas, i) => {
        if (!canvas) return;
        const seriesIndex = i % SERIES_LIST.length;
        const { col, row } = SERIES_LIST[seriesIndex];
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(
          img,
          col * cellW + pad, row * cellH + pad,
          cellW - pad * 2, cellH - pad * 2,
          0, 0, canvas.width, canvas.height
        );
      });
    };
  }, []);

  useEffect(() => { sliceLogos(); }, [sliceLogos]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const animate = () => {
      if (!isPausedRef.current) {
        positionRef.current += SPEED;
        const halfWidth = track.scrollWidth / 2;
        if (positionRef.current >= halfWidth) positionRef.current = 0;
        track.style.transform = `translateX(-${positionRef.current}px)`;
      }
      animationRef.current = requestAnimationFrame(animate);
    };
    animationRef.current = requestAnimationFrame(animate);
    return () => { if (animationRef.current) cancelAnimationFrame(animationRef.current); };
  }, []);

  const scroll = (direction: 'left' | 'right') => {
    const track = trackRef.current;
    if (!track) return;
    const halfWidth = track.scrollWidth / 2;
    positionRef.current = Math.max(0, Math.min(halfWidth - 1,
      positionRef.current + (direction === 'left' ? -320 : 320)
    ));
  };

  const handleSelect = (series: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (pathname.includes('/products')) {
      if (activeFranchise === series) { params.delete('franchise'); }
      else { params.set('franchise', series); }
      router.push(`${pathname}?${params.toString()}`);
    } else {
      router.push(`/products?franchise=${encodeURIComponent(series)}`);
    }
  };

  return (
    <>
      <style>{`
        @keyframes shimmer-sweep {
          0%   { transform: translateX(-100%) skewX(-15deg); opacity: 0; }
          30%  { opacity: 1; }
          100% { transform: translateX(300%) skewX(-15deg); opacity: 0; }
        }
        @keyframes scan-line {
          0%   { transform: translateY(-100%); opacity: 0; }
          10%  { opacity: 0.6; }
          90%  { opacity: 0.6; }
          100% { transform: translateY(200%); opacity: 0; }
        }
        @keyframes glow-pulse {
          0%, 100% { opacity: 0.6; }
          50%       { opacity: 1; }
        }
        @keyframes pip-blink {
          0%, 100% { opacity: 1; box-shadow: 0 0 6px #06B6D4; }
          50%       { opacity: 0.4; box-shadow: 0 0 2px #06B6D4; }
        }
        .series-card:hover .card-shimmer { animation: shimmer-sweep 0.75s ease forwards; }
        .series-card:hover .scan-line    { animation: scan-line 1.2s ease forwards; }
        .active-pip { animation: pip-blink 2s ease-in-out infinite; }
        .active-glow-bar { animation: glow-pulse 2s ease-in-out infinite; }
      `}</style>

      <section className="relative mb-12 pt-20 mt-8">

        {/* Ambient top glow blobs */}
        <div className="absolute top-0 inset-x-0 pointer-events-none overflow-hidden h-40">
          <div className="absolute top-0 left-1/3 w-[500px] h-32 opacity-[0.07]"
            style={{ background: 'radial-gradient(ellipse, #06B6D4 0%, transparent 70%)', filter: 'blur(48px)' }} />
          <div className="absolute top-0 right-1/3 w-[500px] h-32 opacity-[0.07]"
            style={{ background: 'radial-gradient(ellipse, #E879F9 0%, transparent 70%)', filter: 'blur(48px)' }} />
        </div>

        {/* Top border with traveling light */}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10 overflow-hidden">
          <div className="h-px w-full" style={{ background: 'rgba(255,255,255,0.07)' }}>
            <div
              className="h-full w-32"
              style={{
                background: 'linear-gradient(to right, transparent, rgba(6,182,212,0.8), transparent)',
                animation: 'shimmer-sweep 3s ease-in-out infinite',
              }}
            />
          </div>
        </div>

        {/* Header row */}
        <div className="flex items-end justify-between mb-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="flex flex-col gap-2">
            <span className="font-mono text-[10px] uppercase tracking-[0.35em] flex items-center gap-2"
              style={{ color: 'rgba(6,182,212,0.7)' }}>
              <span className="inline-block w-5 h-px" style={{ background: '#06B6D4' }} />
              EXPLORE THE UNIVERSE
            </span>
            <h2 className="font-headline font-black text-3xl md:text-4xl uppercase tracking-widest leading-none"
              style={{ color: '#F1F5F9' }}>
              SHOP BY{' '}
              <span
                className="relative inline-block"
                style={{
                  color: '#06B6D4',
                  textShadow: '0 0 24px rgba(6,182,212,0.7), 0 0 48px rgba(6,182,212,0.3)',
                }}
              >
                SERIES
                <span className="absolute -bottom-[3px] left-0 right-0 h-[2px] rounded-full"
                  style={{ background: 'linear-gradient(90deg, #06B6D4, #E879F9)' }} />
              </span>
            </h2>
          </div>

          <div className="hidden sm:flex items-center gap-3">
            <span className="font-mono text-[9px] uppercase tracking-[0.25em]" style={{ color: '#475569' }}>
              Scroll
            </span>
            {(['left', 'right'] as const).map(dir => (
              <button
                key={dir}
                onClick={() => scroll(dir)}
                className="group relative w-9 h-9 rounded-full flex items-center justify-center focus:outline-none transition-all duration-300"
                suppressHydrationWarning={true}
                style={{
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.08)',
                }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLElement).style.borderColor = 'rgba(6,182,212,0.5)';
                  (e.currentTarget as HTMLElement).style.boxShadow = '0 0 14px rgba(6,182,212,0.2), inset 0 0 8px rgba(6,182,212,0.05)';
                  (e.currentTarget as HTMLElement).style.background = 'rgba(6,182,212,0.06)';
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.08)';
                  (e.currentTarget as HTMLElement).style.boxShadow = 'none';
                  (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.03)';
                }}
              >
                {dir === 'left'
                  ? <ChevronLeft className="w-4 h-4 transition-colors duration-200"
                      style={{ color: '#94A3B8' }}
                      onMouseEnter={e => (e.currentTarget as HTMLElement).style.color = '#06B6D4'}
                      onMouseLeave={e => (e.currentTarget as HTMLElement).style.color = '#94A3B8'} />
                  : <ChevronRight className="w-4 h-4 transition-colors duration-200"
                      style={{ color: '#94A3B8' }} />
                }
              </button>
            ))}
          </div>
        </div>

        {/* Carousel track */}
        <div
          className="relative w-full overflow-hidden"
          style={{
            maskImage: 'linear-gradient(to right, transparent 0%, black 7%, black 93%, transparent 100%)',
            WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 7%, black 93%, transparent 100%)',
          }}
          onMouseEnter={() => { isPausedRef.current = true; }}
          onMouseLeave={() => { isPausedRef.current = false; }}
        >
          <div
            ref={trackRef}
            className="flex gap-5 will-change-transform"
            style={{ width: 'max-content', padding: '12px 2rem 28px' }}
          >
            {DOUBLED_LIST.map((series, index) => {
              const isActive = activeFranchise === series.name;
              return (
                <button
                  key={`${series.name}-${index}`}
                  onClick={() => handleSelect(series.name)}
                  className="series-card group relative flex flex-col items-center gap-3 shrink-0 outline-none"
                  suppressHydrationWarning={true}
                  style={{ transition: 'opacity 0.3s ease' }}
                >
                  {/* Card */}
                  <div
                    className="relative w-32 h-[84px] sm:w-40 sm:h-[104px] rounded-2xl overflow-hidden"
                    style={{
                      transition: 'transform 0.4s cubic-bezier(0.34,1.56,0.64,1), box-shadow 0.3s ease',
                      transform: isActive ? 'translateY(-5px) scale(1.06)' : '',
                      background: isActive
                        ? 'radial-gradient(ellipse at center, rgba(6,182,212,0.15) 0%, rgba(255,255,255,0.06) 100%)'
                        : 'rgba(255,255,255,0.04)',
                      backdropFilter: 'blur(12px)',
                      boxShadow: isActive
                        ? '0 0 0 1.5px rgba(6,182,212,0.9), 0 0 30px rgba(6,182,212,0.4), 0 12px 40px rgba(0,0,0,0.6)'
                        : '0 0 0 1px rgba(255,255,255,0.09), 0 4px 20px rgba(0,0,0,0.4)',
                    }}
                    onMouseEnter={e => {
                      if (!isActive) {
                        (e.currentTarget as HTMLElement).style.transform = 'translateY(-8px) scale(1.05)';
                        (e.currentTarget as HTMLElement).style.boxShadow =
                          '0 0 0 2px rgba(6,182,212,0.6), 0 0 30px rgba(6,182,212,0.3), 0 12px 40px rgba(0,0,0,0.6)';
                        (e.currentTarget as HTMLElement).style.background =
                          'radial-gradient(ellipse at center, rgba(6,182,212,0.12) 0%, rgba(255,255,255,0.08) 100%)';
                      }
                    }}
                    onMouseLeave={e => {
                      if (!isActive) {
                        (e.currentTarget as HTMLElement).style.transform = '';
                        (e.currentTarget as HTMLElement).style.boxShadow =
                          '0 0 0 1px rgba(255,255,255,0.09), 0 4px 20px rgba(0,0,0,0.4)';
                        (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.04)';
                      }
                    }}
                  >
                    {/* Top gradient bar — active */}
                    {isActive && (
                      <div
                        className="active-glow-bar absolute top-0 left-0 right-0 h-[2px] z-20"
                        style={{ background: 'linear-gradient(90deg, #E879F9, #06B6D4, #E879F9)' }}
                      />
                    )}

                    {/* Horizontal scan line on hover */}
                    <div
                      className="scan-line absolute left-0 right-0 h-[1px] z-10 pointer-events-none"
                      style={{ background: 'linear-gradient(to right, transparent, rgba(6,182,212,0.6), transparent)', top: '20%' }}
                    />

                    {/* Shimmer sweep */}
                    <div
                      className="card-shimmer absolute inset-0 z-10 pointer-events-none"
                      style={{
                        background: 'linear-gradient(105deg, transparent 35%, rgba(255,255,255,0.18) 50%, transparent 65%)',
                        transform: 'translateX(-100%) skewX(-15deg)',
                      }}
                    />

                    {/* Corner pips — active */}
                    {isActive && (
                      <>
                        <span className="active-pip absolute top-2 right-2 w-[5px] h-[5px] rounded-full z-20"
                          style={{ background: '#06B6D4' }} />
                        <span className="absolute bottom-2 left-2 w-[5px] h-[5px] rounded-full z-20"
                          style={{ background: '#E879F9', boxShadow: '0 0 8px #E879F9', animation: 'pip-blink 2s ease-in-out 1s infinite' }} />
                      </>
                    )}

                    {/* Logo canvas */}
                    <canvas
                      ref={el => { canvasRefs.current[index] = el; }}
                      width={160}
                      height={104}
                      className="relative z-[5] w-full h-full transform hover:scale-110 transition-transform duration-500"
                      style={{ objectFit: 'contain', padding: '2px' }}
                    />
                  </div>

                  {/* Label + pip */}
                  <div className="flex flex-col items-center gap-[5px]">
                    <span
                      className="font-mono text-[9px] sm:text-[10px] font-bold text-center uppercase max-w-[120px] line-clamp-2 transition-all duration-300"
                      style={{
                        letterSpacing: '0.18em',
                        color: isActive ? '#06B6D4' : '#94A3B8',
                        textShadow: isActive ? '0 0 14px rgba(6,182,212,0.7)' : 'none',
                      }}
                    >
                      {series.name}
                    </span>
                    <span
                      className="w-[5px] h-[5px] rounded-full transition-all duration-400"
                      style={
                        isActive
                          ? { background: '#06B6D4', boxShadow: '0 0 8px #06B6D4', animation: 'pip-blink 2s ease-in-out infinite' }
                          : { background: 'rgba(255,255,255,0.1)' }
                      }
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Bottom rule */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6">
          <div className="h-px w-full" style={{ background: 'rgba(255,255,255,0.05)' }} />
        </div>
      </section>
    </>
  );
};