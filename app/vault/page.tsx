"use client";

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { useVault } from '@/context/VaultContext';
import { RarityBadge } from '@/components/ui/RarityBadge';
import { Package, Shield, Star, Clock, ArrowRight, Play, LayoutGrid, Info } from 'lucide-react';
import { formatPrice } from '@/lib/utils/formatPrice';
import Link from 'next/link';
import { BoxRevealModal } from '@/components/features/vault/BoxRevealModal';
import { BlindBox } from '@/lib/repositories/productRepository';
import { VaultHistoryItem } from '@/context/VaultContext';

export default function VaultPage() {
    const { user, isAuthenticated } = useAuth();
    const { history, collections, unopenedBoxes, consumeBox } = useVault();
    const router = useRouter();

    const [selectedBox, setSelectedBox] = useState<BlindBox | null>(null);
    const [selectedReplayItem, setSelectedReplayItem] = useState<VaultHistoryItem | null>(null);

    useEffect(() => {
        if (!isAuthenticated) {
            router.push('/login?redirect=/vault');
        }
    }, [isAuthenticated, router]);

    // Calculate completion metrics
    const totalUnlocked = collections.reduce((acc, col) => acc + col.unlocked, 0);
    const totalPossible = collections.reduce((acc, col) => acc + col.total, 0);
    const completionRate = totalPossible > 0 ? Math.round((totalUnlocked / totalPossible) * 100) : 0;

    return (
        <div className="min-h-screen pt-28 pb-20 px-6 sm:px-12 max-w-[1600px] mx-auto space-y-16">
            
            {/* SECTION 1: USER PROFILE HEADER */}
            <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 glass-panel p-8 sm:p-12 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-[80px] -mr-32 -mt-32 transition-transform duration-700 group-hover:scale-110"></div>
                    
                    <div className="relative z-10 flex flex-col sm:flex-row gap-8 items-start sm:items-center">
                        <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-primary to-accent p-[2px] shadow-glow-cyan">
                            <div className="w-full h-full bg-bg rounded-2xl flex items-center justify-center overflow-hidden">
                                {user?.avatar ? (
                                    <img src={user.avatar} alt="Avatar" className="w-full h-full object-cover" />
                                ) : (
                                    <span className="text-3xl font-display font-black text-primary">{user?.name?.charAt(0) || 'O'}</span>
                                )}
                            </div>
                        </div>
                        
                        <div className="space-y-2">
                            <div className="flex items-center gap-3">
                                <h1 className="text-3xl sm:text-5xl font-display font-black uppercase tracking-tighter">{user?.name || 'Operative'}</h1>
                                <span className="px-3 py-1 bg-primary/10 border border-primary/30 text-primary font-mono text-[10px] font-bold rounded-full uppercase tracking-widest">Rank: Elite</span>
                            </div>
                            <p className="text-muted font-medium max-w-md">Synchronized with Tokyo-01 HQ. Your digital collection is secured under the Neon Protocol.</p>
                        </div>
                    </div>

                    <div className="grid grid-cols-3 gap-4 mt-12 pt-8 border-t border-white/5">
                        <div className="space-y-1 text-center sm:text-left">
                            <p className="font-mono text-[10px] text-muted uppercase tracking-[0.2em]">Total Pulls</p>
                            <p className="text-2xl sm:text-4xl font-display font-black text-primary">{totalUnlocked}</p>
                        </div>
                        <div className="space-y-1 text-center sm:text-left">
                            <p className="font-mono text-[10px] text-muted uppercase tracking-[0.2em]">Vault Value</p>
                            <p className="text-2xl sm:text-4xl font-display font-black text-accent">{formatPrice(totalUnlocked * 8500)}</p>
                        </div>
                        <div className="space-y-1 text-center sm:text-left">
                            <p className="font-mono text-[10px] text-muted uppercase tracking-[0.2em]">Sync Progress</p>
                            <p className="text-2xl sm:text-4xl font-display font-black text-text">{completionRate}%</p>
                        </div>
                    </div>
                </div>

                <div className="glass-panel p-8 flex flex-col justify-between border-primary/20 bg-primary/5">
                    <div className="space-y-4">
                        <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
                            <Shield className="text-primary w-6 h-6" />
                        </div>
                        <h2 className="text-2xl font-display font-black uppercase tracking-tighter">Vault Security</h2>
                        <p className="text-sm text-muted">Multi-layer encryption active. All physical assets are stored in our climate-controlled Tokyo facility.</p>
                    </div>
                    <button className="w-full py-4 mt-8 bg-primary text-bg font-display font-black text-[10px] uppercase tracking-[0.2em] rounded-xl shadow-glow-cyan hover:scale-[1.02] transition-all">
                        Upgrade_Security
                    </button>
                </div>
            </section>

            {/* SECTION 2: UNOPENED LOOT */}
            <section className="space-y-8">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center">
                            <Package className="text-accent w-5 h-5" />
                        </div>
                        <h2 className="text-3xl font-display font-black uppercase tracking-tighter">Unopened Transmissions</h2>
                    </div>
                    <span className="font-mono text-sm text-accent font-bold">{unopenedBoxes.length} Boxes Pending</span>
                </div>

                {unopenedBoxes.length === 0 ? (
                    <div className="h-64 glass-panel border-dashed flex flex-col items-center justify-center space-y-4 opacity-50">
                        <Package className="w-12 h-12 text-muted" />
                        <p className="font-mono text-xs uppercase tracking-widest text-muted">No pending transmissions detected</p>
                        <Link href="/products" className="text-primary hover:underline font-mono text-[10px] uppercase tracking-widest">Initialize Acquisition</Link>
                    </div>
                ) : (
                    <div className="flex gap-6 overflow-x-auto pb-6 styled-scrollbar scroll-smooth">
                        {unopenedBoxes.map((box) => (
                            <div key={box.id} className="min-w-[320px] glass-panel p-6 flex flex-col gap-6 group">
                                <div className="h-48 relative rounded-xl overflow-hidden bg-black/40">
                                    <img src={box.boxImageUrl} alt={box.seriesName} className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500" />
                                    <div className="absolute inset-0 bg-gradient-to-t from-bg to-transparent opacity-40"></div>
                                </div>
                                <div className="space-y-4">
                                    <div>
                                        <p className="font-mono text-[9px] text-accent uppercase tracking-widest mb-1">{box.franchise}</p>
                                        <h3 className="font-display font-bold text-lg uppercase leading-tight line-clamp-1">{box.seriesName}</h3>
                                    </div>
                                    <button 
                                        onClick={() => setSelectedBox(box)}
                                        className="w-full py-4 bg-accent/10 border border-accent/30 text-accent font-display font-black text-[10px] uppercase tracking-[0.2em] rounded-xl hover:bg-accent hover:text-bg transition-all flex items-center justify-center gap-2 group/btn shadow-glow-magenta"
                                    >
                                        Execute_Unboxing <ArrowRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </section>

            {/* SECTION 3: DIGITAL DISPLAY CASE */}
            <section className="space-y-8">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                            <LayoutGrid className="text-primary w-5 h-5" />
                        </div>
                        <h2 className="text-3xl font-display font-black uppercase tracking-tighter">Digital Display Case</h2>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {collections.map((col) => (
                        <div key={col.id} className="glass-panel p-8 space-y-8 group">
                            <div className="flex items-center justify-between">
                                <div className="space-y-1">
                                    <h3 className="text-2xl font-display font-black uppercase tracking-tighter group-hover:text-primary transition-colors">{col.title}</h3>
                                    <p className="font-mono text-[10px] text-muted uppercase tracking-[0.2em]">{col.tier}</p>
                                </div>
                                <div className="text-right">
                                    <p className="font-display font-black text-xl text-primary">{col.unlocked} / {col.total}</p>
                                    <p className="font-mono text-[9px] text-muted uppercase tracking-widest">Synchronized</p>
                                </div>
                            </div>

                            <div className="grid grid-cols-4 gap-4 p-4 bg-black/20 rounded-2xl border border-white/5 relative overflow-hidden">
                                {col.figures.map((fig) => (
                                    <div key={fig.id} className="aspect-[4/5] relative rounded-lg overflow-hidden bg-surface/40 flex items-center justify-center group/fig">
                                        {fig.placeholder ? (
                                            <div className="flex flex-col items-center gap-2 opacity-20">
                                                <Shield size={24} className="text-muted" />
                                                <span className="font-mono text-[8px] uppercase tracking-widest italic">{fig.placeholder === 'lock' ? 'LOCKED' : 'EMPTY'}</span>
                                            </div>
                                        ) : (
                                            <>
                                                <img 
                                                  src={fig.img} 
                                                  alt="Collected Figure" 
                                                  className={`w-full h-full object-contain p-2 ${fig.grayscale ? 'grayscale opacity-50' : 'drop-shadow-glow-cyan'} group-hover/fig:scale-110 transition-all duration-500`} 
                                                />
                                                {!fig.grayscale && <div className="absolute bottom-2 right-2 w-2 h-2 rounded-full bg-primary shadow-glow-cyan"></div>}
                                            </>
                                        )}
                                    </div>
                                ))}
                                <div className="absolute inset-0 bg-gradient-to-t from-primary/5 to-transparent pointer-events-none"></div>
                            </div>

                            <div className="flex items-center justify-between pt-4 border-t border-white/5">
                                <span className="font-mono text-[10px] text-muted uppercase tracking-widest leading-none">Market Estimate: <span className="text-text font-bold">{col.value}</span></span>
                                <button className="flex items-center gap-2 text-primary font-display font-black text-[9px] uppercase tracking-widest hover:translate-x-1 transition-all">
                                    View_Details <ArrowRight size={12} />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* SECTION 4: MISSION LOG (PULL HISTORY) */}
            <section className="space-y-8">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                            <Clock className="text-primary w-5 h-5" />
                        </div>
                        <h2 className="text-3xl font-display font-black uppercase tracking-tighter">Mission Log</h2>
                    </div>
                </div>

                <div className="glass-panel overflow-hidden border-white/5">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="bg-white/5 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                                <tr>
                                    <th className="px-8 py-6">Operative_ID</th>
                                    <th className="px-8 py-6">Item_Acquired</th>
                                    <th className="px-8 py-6 text-center">Rarity_Core</th>
                                    <th className="px-8 py-6">Timestamp</th>
                                    <th className="px-8 py-6 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/5 font-display">
                                {history.map((item) => (
                                    <tr key={item.id} className="hover:bg-white/5 transition-all group">
                                        <td className="px-8 py-6 font-mono text-xs text-muted">{item.identifier}</td>
                                        <td className="px-8 py-6">
                                            <div className="flex items-center gap-4">
                                                <div className="w-12 h-12 rounded-lg bg-black/40 p-1 flex items-center justify-center border border-white/5">
                                                    <img src={item.img} alt={item.title} className="w-full h-full object-contain" />
                                                </div>
                                                <span className="font-bold text-sm sm:text-lg uppercase tracking-tight">{item.title}</span>
                                            </div>
                                        </td>
                                        <td className="px-8 py-6">
                                            <div className="flex justify-center">
                                                <span className={`px-4 py-1.5 rounded-md text-[10px] font-black tracking-widest ${item.bg} ${item.color} uppercase`}>
                                                    {item.rarity}
                                                </span>
                                            </div>
                                        </td>
                                        <td className="px-8 py-6 font-mono text-xs text-muted">{item.time}</td>
                                        <td className="px-8 py-6 text-right">
                                            <button 
                                                onClick={() => setSelectedReplayItem(item)}
                                                className="p-3 rounded-xl bg-primary/10 text-primary hover:bg-primary hover:text-bg transition-all active:scale-95 shadow-glow-cyan"
                                            >
                                                <Play fill="currentColor" size={14} />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>

            {/* REVEAL TERMINAL MODAL */}
            {(selectedBox || selectedReplayItem) && (
                <BoxRevealModal 
                    box={selectedBox} 
                    replayItem={selectedReplayItem} 
                    onClose={() => {
                        setSelectedBox(null);
                        setSelectedReplayItem(null);
                    }} 
                />
            )}
        </div>
    );
}
