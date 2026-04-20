"use client";

import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Rarity_Tier as RarityTier, BlindBox } from '@/types';
import { rollProbability } from '@/lib/utils/rarityUtils';
import { useVault, type VaultHistoryItem } from '@/context/VaultContext';
import { X } from 'lucide-react';

interface BoxRevealModalProps {
  box: BlindBox | null;
  replayItem?: VaultHistoryItem | null;
  onClose: () => void;
}

export const BoxRevealModal: React.FC<BoxRevealModalProps> = ({ box, replayItem, onClose }) => {
  const [step, setStep] = useState<'IDLE' | 'ANIMATING' | 'REVEALED'>('ANIMATING');
  const [resultId, setResultId] = useState<RarityTier | null>(null);
  const [revealedImage, setRevealedImage] = useState<string | null>(null);
  const { saveToVault, consumeBox } = useVault();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    return () => setMounted(false);
  }, []);

  const handleSave = () => {
    if (resultId && box) {
        consumeBox(box.id);
        saveToVault(box, resultId, revealedImage || box.boxImageUrl.replace('/src/assets/', '/'));
    }
    onClose();
  };

  const performPull = (forcedTier?: RarityTier) => {
    if (replayItem || !box) return;
    setStep('ANIMATING');
    const rolled = forcedTier || rollProbability(box.probabilities);
    setResultId(rolled);
    
    // Choose a random figure from possibleItems if available
    if (box.possibleItems && box.possibleItems.length > 0) {
       const randomIdx = Math.floor(Math.random() * box.possibleItems.length);
       setRevealedImage(box.possibleItems[randomIdx].replace('/src/assets/', '/'));
    } else {
       setRevealedImage(box.boxImageUrl.replace('/src/assets/', '/'));
    }
    
    setTimeout(() => {
      setStep('REVEALED');
    }, 2000);
  };

  useEffect(() => {
    if (replayItem) {
      // Mapping stored string rarity back to enum for display
      const tierMap: Record<string, RarityTier> = {
        '5+ CHASE': RarityTier.SECRET,
        'RARE': RarityTier.RARE,
        'COMMON': RarityTier.COMMON
      };
      setResultId(tierMap[replayItem.rarity] || RarityTier.COMMON);
      setRevealedImage(replayItem.img.replace('/src/assets/', '/'));
      setStep('REVEALED');
    } else {
      performPull();
    }
  }, [replayItem]);

  if (!mounted || step === 'IDLE') return null;



  // ANIMATING PHASE
  if (step === 'ANIMATING' && box) {
    return createPortal(
      <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-bg/95 backdrop-blur-xl">
        <div className="w-48 h-64 bg-surface-highest border-2 border-primary/50 shadow-glow-cyan animate-pulse flex items-center justify-center rounded-xl overflow-hidden mb-8">
            <img src={box.boxImageUrl.replace('/src/assets/', '/')} alt="scanning box" className="w-full h-full object-cover opacity-50" />
        </div>
        <h2 className="font-headline font-black text-3xl text-primary animate-pulse tracking-[0.2em] uppercase">Simulating Pull...</h2>
        <p className="text-muted font-mono mt-4 tracking-widest text-sm uppercase">CALCULATING PROBABILITY MATRICES</p>
        
        {/* DEV OVERRIDE BUTTONS */}
        <div className="mt-12 flex gap-4 opacity-50 hover:opacity-100 transition-opacity">
           <button onClick={() => performPull(RarityTier.COMMON)} className="px-4 py-2 border border-slate-500 text-slate-500 rounded text-xs font-mono uppercase hover:bg-slate-500 hover:text-bg">Force Common</button>
           <button onClick={() => performPull(RarityTier.RARE)} className="px-4 py-2 border border-primary text-primary rounded text-xs font-mono uppercase hover:bg-primary hover:text-bg">Force Rare</button>
           <button onClick={() => performPull(RarityTier.SECRET)} className="px-4 py-2 border border-gold text-gold rounded text-xs font-mono uppercase hover:bg-gold hover:text-bg">Force Secret</button>
        </div>
      </div>,
      document.body
    );
  }

  // SECRET RENDER
  if (resultId === RarityTier.SECRET) {
    return createPortal(
      <div className="fixed inset-0 z-[100] flex items-center justify-center bg-bg/80 backdrop-blur-3xl overflow-hidden text-text">
        <div className="absolute top-1/4 -left-20 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-1/4 -right-20 w-[600px] h-[600px] bg-secondary/10 rounded-full blur-[120px]"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gold/10 rounded-full blur-[150px]"></div>
        
        {/* Confetti Elements */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
             <div className="absolute w-2 h-2 bg-gold top-20 left-1/4 rotate-12 opacity-80" style={{ clipPath: 'polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)' }} />
             <div className="absolute w-4 h-4 bg-gold top-40 right-1/4 -rotate-45" style={{ clipPath: 'polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)' }} />
             <div className="absolute w-3 h-3 bg-gold bottom-20 left-1/3 rotate-90" style={{ clipPath: 'polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)' }} />
             <div className="absolute w-5 h-5 bg-gold bottom-40 right-1/3 -rotate-12" style={{ clipPath: 'polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)' }} />
        </div>

        <div className="relative w-full max-w-4xl px-4 flex flex-col items-center animate-in zoom-in slide-in-from-bottom-8 duration-700">
            <div className="absolute -top-6 z-20 px-8 py-3 rounded-full bg-gold text-[#3d2b00] font-display font-black text-xl tracking-[0.15em] shadow-[0_0_40px_rgba(255,209,111,0.6)] flex items-center gap-3">
                SECRET ✦ CHASE
            </div>
            
            <div className="w-full aspect-auto md:aspect-[16/10] bg-surface rounded-xl overflow-hidden shadow-2xl relative flex flex-col md:flex-row items-stretch border-2 border-transparent"
                 style={{ background: 'linear-gradient(#060e20, #060e20) padding-box, linear-gradient(135deg, #ffd16f, #fcc025, #ec7cfd) border-box' }}>
                
                <div className="relative flex-1 bg-black flex items-center justify-center overflow-hidden min-h-[400px]">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(252,192,37,0.15)_0%,_transparent_70%)]"></div>
                    <div className="absolute bottom-0 w-full h-1/2 bg-gradient-to-t from-gold/10 to-transparent"></div>
                    <div className="absolute bottom-12 w-64 h-8 bg-surface-highest rounded-full shadow-[0_15px_40px_rgba(0,0,0,0.8)] border-b-4 border-gold/40"></div>
                    
                    <div className="relative z-10 w-full h-full flex items-center justify-center p-12">
                        <img className="max-h-full drop-shadow-[0_20px_50px_rgba(252,192,37,0.4)] object-contain" src={revealedImage || box?.boxImageUrl.replace('/src/assets/', '/')} alt={replayItem ? replayItem.title : box?.seriesName} />
                    </div>
                </div>

                <div className="w-full md:w-[400px] p-10 flex flex-col justify-center bg-surface-high/4 backdrop-blur-md">
                    <div className="space-y-1 mb-8">
                        <span className="font-mono text-gold font-bold tracking-widest text-sm uppercase">Legendary Pull</span>
                        <h2 className="font-display font-black text-4xl leading-tight tracking-tighter text-text uppercase">{replayItem ? replayItem.title.replace(' Variant', '') : box?.seriesName}</h2>
                        <h3 className="font-display font-bold text-2xl text-gold uppercase">Unknown (Secret Ver.)</h3>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mb-10">
                        <div className="bg-black p-4 rounded-lg border-l-2 border-gold font-display uppercase tracking-tighter">
                            <p className="text-[10px] text-muted font-mono uppercase tracking-widest mb-1">Rarity Rank</p>
                            <p className="font-mono text-gold font-bold text-lg">{box && box.probabilities.find(p => p.tier === resultId)?.percentage || '< 5'}%</p>
                        </div>
                        <div className="bg-black p-4 rounded-lg border-l-2 border-primary font-display uppercase tracking-tighter">
                            <p className="text-[10px] text-muted font-mono uppercase tracking-widest mb-1">Market Val.</p>
                            <p className="font-mono text-primary font-bold text-lg">???</p>
                        </div>
                    </div>

                    {!replayItem && (
                    <div className="space-y-4">
                        <button onClick={handleSave} className="w-full h-14 bg-primary text-bg font-display font-bold text-lg rounded-full shadow-[0_0_30px_rgba(83,221,252,0.3)] hover:scale-105 active:scale-95 transition-all uppercase">Save to Loot Room</button>
                        <button onClick={() => performPull()} className="w-full h-14 bg-white/5 text-text font-display font-semibold text-lg rounded-full border border-white/10 hover:bg-white/10 transition-colors uppercase">Pull Again</button>
                    </div>
                    )}
                </div>
            </div>
            
            <p className="mt-8 text-muted font-mono text-sm tracking-wider opacity-60 uppercase">CLICK X TO DISMISS TERMINAL</p>
        </div>
        <button onClick={onClose} className="absolute top-8 right-8 text-white/40 hover:text-white"><X size={32} /></button>
      </div>,
      document.body
    );
  }

  // RARE RENDER
  if (resultId === RarityTier.RARE) {
    return createPortal(
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 bg-bg/95 backdrop-blur-3xl text-text overflow-hidden">
        <div className="absolute inset-0 pointer-events-none opacity-20" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 0l25.98 15v30L30 60 4.02 45V15z' fill-opacity='0.04' fill='%2353ddfc' fill-rule='evenodd'/%3E%3C/svg%3E\")" }}></div>
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-primary/10 blur-[120px] rounded-full pointer-events-none"></div>

        <div className="relative glass-panel bg-surface/40 backdrop-blur-2xl max-w-5xl w-full rounded-2xl overflow-hidden shadow-[0_0_80px_rgba(83,221,252,0.15)] border border-primary/20 flex flex-col md:flex-row animate-in zoom-in slide-in-from-bottom-8 duration-700">
            <div className="w-full md:w-3/5 relative min-h-[400px] md:min-h-[600px] flex items-center justify-center p-12 overflow-hidden bg-black">
                <div className="absolute top-8 left-8 z-20 bg-primary/20 backdrop-blur-md border border-primary/40 px-6 py-2 rounded-full flex items-center shadow-[0_0_20px_rgba(83,221,252,0.4)]">
                    <span className="font-display font-black text-primary uppercase tracking-[0.2em] text-lg">Rare</span>
                </div>
                
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-2/3 h-32 blur-3xl" style={{ background: 'radial-gradient(circle, rgba(83, 221, 252, 0.2) 0%, rgba(83, 221, 252, 0) 70%)' }}></div>
                <div className="relative z-10 transition-transform duration-700 hover:scale-105 h-full py-8">
                    <img alt="Figure" className="h-full w-auto drop-shadow-[0_20px_50px_rgba(83,221,252,0.3)] object-contain" src={revealedImage || box?.boxImageUrl.replace('/src/assets/', '/')}/>
                </div>
            </div>

            <div className="w-full md:w-2/5 p-10 bg-surface-high/4 flex flex-col justify-between border-l border-white/5">
                <div>
                    <div className="mb-2">
                        <span className="font-mono text-pink-400 text-xs uppercase tracking-widest bg-pink-400/10 px-2 py-1 rounded">EPIC VARIANT</span>
                    </div>
                    <h1 className="font-display text-4xl font-black text-text mb-2 leading-none uppercase">{replayItem ? replayItem.title.replace(' Variant', '') : box?.seriesName}</h1>
                    <h2 className="font-display text-2xl font-bold text-primary mb-6 italic uppercase">Unknown Drop</h2>
                    
                    <div className="space-y-6 mb-8">
                        <div>
                            <p className="font-mono text-[10px] text-muted uppercase mb-1">Figure Specs</p>
                            <div className="flex gap-4">
                                <div><span className="text-[10px] text-muted uppercase block">Scale</span><span className="font-bold text-text">1/7 Non-scale</span></div>
                                <div className="w-px h-8 bg-white/10"></div>
                                <div><span className="text-[10px] text-muted uppercase block">Material</span><span className="font-bold text-text">PVC / ABS</span></div>
                            </div>
                        </div>
                    </div>
                </div>

                {!replayItem && (
                <div className="flex flex-col gap-3">
                    <button onClick={handleSave} className="w-full bg-primary hover:bg-primary/80 text-bg font-display font-bold py-4 rounded-full transition-all shadow-[0_10px_30px_rgba(83,221,252,0.2)] uppercase">
                        SAVE TO LOOT ROOM
                    </button>
                    <button onClick={() => performPull()} className="w-full bg-transparent hover:bg-white/5 border border-white/10 text-text font-display font-bold py-3 rounded-full transition-all uppercase">
                        PULL AGAIN
                    </button>
                </div>
                )}
            </div>
        </div>
        <button onClick={onClose} className="absolute top-8 right-8 text-white/40 hover:text-white"><X size={32} /></button>
      </div>,
      document.body
    );
  }

  // COMMON RENDER
  return createPortal(
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 bg-bg/95 backdrop-blur-3xl overflow-hidden font-body text-text">
        <div className="absolute inset-0 pointer-events-none opacity-10" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 0l25.98 15v30L30 60 4.02 45V15z' fill-opacity='0.04' fill='%2353ddfc' fill-rule='evenodd'/%3E%3C/svg%3E\")" }}></div>
        
        <div className="relative w-full max-w-4xl bg-surface/40 backdrop-blur-2xl rounded-2xl border border-white/10 shadow-2xl overflow-hidden flex flex-col md:flex-row animate-in zoom-in slide-in-from-bottom-8 duration-700">
            <div className="relative w-full md:w-1/2 min-h-[400px] flex items-center justify-center p-12 bg-black overflow-hidden">
                <div className="relative z-10 transition-transform duration-700 hover:scale-105 py-8 h-full">
                    <img alt="Figure" className="h-full w-auto object-contain drop-shadow-[0_20px_50px_rgba(0,0,0,0.8)]" src={revealedImage || box?.boxImageUrl.replace('/src/assets/', '/')}/>
                </div>
            </div>

            <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center bg-surface-high/4">
                <div className="mb-2">
                    <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted px-3 py-1 bg-surface rounded-full border border-white/10">
                        Common Variant
                    </span>
                </div>
                <h1 className="font-display font-bold text-3xl md:text-5xl text-text leading-none mb-4 tracking-tighter uppercase">
                    {replayItem ? replayItem.title.replace(' Variant', '') : box?.seriesName}
                </h1>
                
                <div className="space-y-4 mb-10">
                    <div className="flex items-center gap-4">
                        <span className="font-mono text-primary text-lg">SKU: {replayItem ? replayItem.id : box?.id}</span>
                        <span className="w-1.5 h-1.5 rounded-full bg-muted"></span>
                        <span className="font-mono text-muted uppercase">LVL. 01 BASE</span>
                    </div>
                </div>

                {!replayItem && (
                <div className="flex flex-col gap-4">
                    <button onClick={handleSave} className="w-full py-4 bg-primary text-bg rounded-full font-display font-bold uppercase tracking-wider transition-all hover:shadow-[0_0_20px_rgba(83,221,252,0.4)] hover:scale-[1.02] active:scale-95">
                        Save to Loot Room
                    </button>
                    <button onClick={() => performPull()} className="w-full py-4 border border-white/10 text-text hover:bg-white/5 rounded-full font-display font-bold uppercase tracking-wider transition-all active:scale-95">
                        Pull Again
                    </button>
                </div>
                )}
            </div>
        </div>
        <button onClick={onClose} className="absolute top-8 right-8 text-white/40 hover:text-white"><X size={32} /></button>
      </div>,
      document.body
  );
};
