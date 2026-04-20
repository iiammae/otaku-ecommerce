"use client";

import React from 'react';
import { useAuth } from '@/context/AuthContext';
import { useOrders } from '@/context/OrderContext';
import { useWishlist } from '@/context/WishlistContext';
import { useVault } from '@/context/VaultContext';
import { Shield, Star, Heart, Package, ArrowRight, Activity, Zap } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function AccountPage() {
    const { user, isAuthenticated } = useAuth();
    const { orders } = useOrders();
    const { wishlistItems } = useWishlist();
    const { collections } = useVault();
    const router = useRouter();

    useEffect(() => {
        if (!isAuthenticated) {
            router.push('/login');
        }
    }, [isAuthenticated, router]);

    if (!isAuthenticated) return null;

    const totalOrders = orders ? orders.length : 0;
    const wishlistCount = wishlistItems ? wishlistItems.length : 0;
    const itemsInVault = collections ? collections.reduce((acc, col) => acc + col.unlocked, 0) : 0;

    return (
        <div className="pt-24 px-8 md:px-12 pb-20 min-h-screen w-full lg:max-w-7xl lg:mx-auto font-body text-text space-y-12">
            
            {/* WELCOME SECTION */}
            <header className="relative py-12 px-8 sm:px-12 rounded-3xl border border-white/5 bg-surface/20 backdrop-blur-3xl overflow-hidden group">
                <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-[80px] -mr-32 -mt-32"></div>
                
                <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-8">
                    <div className="space-y-4 text-center md:text-left">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary font-mono text-[9px] font-bold uppercase tracking-widest leading-none">
                            <Zap size={10} fill="currentColor" /> Welcome_Back_Operative
                        </div>
                        <h1 className="text-4xl sm:text-6xl font-display font-black text-white tracking-tighter uppercase leading-none">
                            {user?.name || 'NEON_GUEST'}<span className="text-primary opacity-50">.Sanctuary</span>
                        </h1>
                        <p className="text-muted max-w-xl text-sm font-medium uppercase tracking-tight opacity-70">
                            Your secure terminal for managing multiverse acquisitions and personal artifacts. All systems nominal.
                        </p>
                    </div>

                    <div className="flex gap-4">
                        <Link href="/vault" className="px-8 py-4 bg-primary text-bg rounded-xl font-display font-black text-[10px] uppercase tracking-[0.2em] shadow-glow-cyan hover:scale-[1.02] transition-all">
                            Access_Vault
                        </Link>
                    </div>
                </div>
            </header>

            {/* QUICK STATS */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div className="glass-panel p-6 flex items-center gap-6">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                        <Package size={20} />
                    </div>
                    <div>
                        <p className="text-[10px] font-mono font-bold text-muted uppercase tracking-widest">Acquisitions</p>
                        <p className="text-2xl font-display font-black text-white">{totalOrders} <span className="text-xs text-muted font-normal">Active</span></p>
                    </div>
                </div>
                <div className="glass-panel p-6 flex items-center gap-6 text-accent">
                    <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
                        <Heart size={20} fill="currentColor" />
                    </div>
                    <div>
                        <p className="text-[10px] font-mono font-bold text-muted uppercase tracking-widest">Wishes</p>
                        <p className="text-2xl font-display font-black text-white">{wishlistCount} <span className="text-xs text-muted font-normal">Stored</span></p>
                    </div>
                </div>
                <div className="glass-panel p-6 flex items-center gap-6 text-gold">
                    <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center">
                        <Star size={20} fill="currentColor" />
                    </div>
                    <div>
                        <p className="text-[10px] font-mono font-bold text-muted uppercase tracking-widest">Vaulted Items</p>
                        <p className="text-2xl font-display font-black text-white">{itemsInVault} <span className="text-xs text-muted font-normal">Secured</span></p>
                    </div>
                </div>
            </div>

            {/* MAIN DASHBOARD SECTIONS */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                
                {/* RECENT ORDERS SUMMARY */}
                <div className="glass-panel p-8 space-y-8 flex flex-col">
                    <div className="flex items-center justify-between">
                        <h2 className="text-2xl font-display font-black uppercase tracking-tighter">Recent Transmission</h2>
                        <Link href="/account/orders" className="text-primary font-display font-bold text-[9px] uppercase tracking-widest flex items-center gap-2 hover:translate-x-1 transition-transform">
                            Full_History <ArrowRight size={12} />
                        </Link>
                    </div>

                    {orders && orders.length > 0 ? (
                        <div className="space-y-4 flex-1">
                            {orders.slice(0, 3).map((order) => (
                                <div key={order.id} className="p-4 bg-white/5 rounded-xl border border-white/5 flex items-center justify-between group hover:border-primary/20 transition-all">
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 bg-bg rounded-lg flex items-center justify-center font-mono text-[10px] text-primary border border-primary/20 font-black italic">
                                            #{order.id.slice(-4)}
                                        </div>
                                        <div>
                                            <p className="font-display font-bold text-xs uppercase text-text">{order.items[0]?.name || 'Unknown Item'}</p>
                                            <p className="font-mono text-[9px] text-muted uppercase">{order.date}</p>
                                        </div>
                                    </div>
                                    <span className="px-3 py-1 bg-primary/10 text-primary text-[8px] font-black rounded-full uppercase tracking-widest">{order.status}</span>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="flex-1 flex flex-col items-center justify-center py-12 space-y-4 opacity-40">
                            <Activity size={32} className="text-muted" />
                            <p className="font-mono text-[9px] uppercase tracking-widest">No recent transmissions detected</p>
                        </div>
                    )}
                </div>

                {/* WISHLIST TEASER */}
                <div className="glass-panel p-8 space-y-8 flex flex-col">
                    <div className="flex items-center justify-between">
                        <h2 className="text-2xl font-display font-black uppercase tracking-tighter">Priority Wishes</h2>
                        <Link href="/account/wishlist" className="text-accent font-display font-bold text-[9px] uppercase tracking-widest flex items-center gap-2 hover:translate-x-1 transition-transform">
                            Access_Sanctuary <ArrowRight size={12} />
                        </Link>
                    </div>

                    {wishlistItems && wishlistItems.length > 0 ? (
                        <div className="grid grid-cols-3 gap-4 flex-1">
                            {wishlistItems.slice(0, 3).map((item) => (
                                <Link key={item.id} href={`/products/${item.id}`} className="aspect-square rounded-xl bg-black/20 border border-white/5 p-2 group overflow-hidden">
                                     <img src={item.imageUrl} alt={item.name} className="w-full h-full object-contain mix-blend-screen group-hover:scale-110 transition-transform duration-500" />
                                </Link>
                            ))}
                        </div>
                    ) : (
                        <div className="flex-1 flex flex-col items-center justify-center py-12 space-y-4 opacity-40">
                            <Shield size={32} className="text-muted" />
                            <p className="font-mono text-[9px] uppercase tracking-widest">Wishes are currently offline</p>
                        </div>
                    )}

                    <div className="p-4 bg-primary/5 rounded-2xl border border-primary/20 mt-auto">
                        <p className="font-mono text-[9px] text-primary uppercase font-bold tracking-widest mb-1">Status Report</p>
                        <p className="text-xs text-text opacity-70">The vault is currently ready for new item synchronization. Complete your orders to expand your rank.</p>
                    </div>
                </div>

            </div>
        </div>
    );
}
