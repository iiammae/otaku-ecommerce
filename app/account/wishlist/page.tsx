"use client";

import React from 'react';
import { X, ShoppingBag, Heart } from 'lucide-react';
import { formatPrice } from '@/lib/utils/formatPrice';
import toast from 'react-hot-toast';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import { useRouter } from 'next/navigation';
import { Product } from '@/types';

export default function WishlistPage() {
    const { addToCart } = useCart();
    const { wishlistItems, removeFromWishlist } = useWishlist();
    const router = useRouter();

    const handleMoveToCart = (item: Product) => {
        addToCart(item);
        removeFromWishlist(item.id);
        toast.success("Moved to your vault cart!");
    };

    const handleRemove = (item: Product) => {
         removeFromWishlist(item.id);
         toast("Removed from your wishes", { icon: '🗑️' });
    };

    return (
        <div className="pt-24 px-8 md:px-12 pb-20 min-h-screen w-full lg:max-w-7xl lg:mx-auto font-body text-text">
            <header className="mb-12">
                <span className="text-primary font-mono text-[10px] tracking-widest mb-2 block uppercase">Terminal / User / Wishlist</span>
                <h1 className="text-4xl md:text-5xl font-display font-black text-white tracking-tighter mb-4 uppercase leading-none">My <span className="text-primary">Wishlist</span></h1>
                <p className="text-muted max-w-2xl text-sm font-medium uppercase tracking-tight opacity-70">Your curated sanctuary of upcoming acquisitions and coveted artifacts from across the multiverse.</p>
            </header>

            {wishlistItems.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-32 bg-surface/30 backdrop-blur-md border border-white/5 rounded-2xl group hover:border-primary/20 transition-all duration-500">
                    <div className="relative mb-8">
                        <Heart size={64} className="text-muted opacity-10 group-hover:opacity-20 transition-opacity" />
                        <div className="absolute inset-0 bg-primary/5 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    </div>
                    <h3 className="text-2xl font-display font-black text-white mb-2 uppercase">No active wishes</h3>
                    <p className="text-muted font-mono text-[10px] uppercase tracking-widest mb-10">Your sanctuary is currently awaiting your desires.</p>
                    <button 
                        onClick={() => router.push('/products')} 
                        className="px-10 py-4 bg-primary text-bg rounded-full font-display items-center gap-2 font-black transition-all shadow-glow-cyan active:scale-95 uppercase tracking-widest text-xs"
                    >
                        EXPLORE_MULTIVERSE
                    </button>
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                    {wishlistItems.map(item => (
                        <div key={item.id} className="group relative bg-surface/40 backdrop-blur-xl rounded-2xl p-5 border border-white/10 hover:border-primary/30 transition-all duration-500 shadow-2xl flex flex-col h-full">
                            
                            {/* Image Container */}
                            <div className="relative w-full aspect-[4/5] rounded-xl overflow-hidden mb-6 bg-black/20 group/img">
                                <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover/img:opacity-100 transition-opacity"></div>
                                <img 
                                    alt={item.name} 
                                    className="w-full h-full object-contain mix-blend-screen group-hover:scale-110 transition-transform duration-700 cursor-pointer p-4 drop-shadow-2xl" 
                                    src={item.imageUrl.replace('/src/assets/', '/')} 
                                    onClick={() => router.push(`/products/${item.id}`)}
                                />
                                <div className="absolute top-3 left-3 px-3 py-1 backdrop-blur-md rounded-lg text-[9px] font-mono font-black border bg-black/60 text-primary border-primary/20 uppercase tracking-widest">
                                    {item.releaseStatus === 'IN_STOCK' ? "IN_STOCK" : "PRE_ORDER"}
                                </div>
                                <button 
                                    onClick={(e) => { e.stopPropagation(); handleRemove(item); }}
                                    className="absolute top-3 right-3 w-8 h-8 flex items-center justify-center bg-white/5 hover:bg-red-500 text-muted hover:text-white rounded-lg backdrop-blur-sm transition-all border border-white/5 hover:border-red-500 z-10"
                                >
                                    <X size={16} />
                                </button>
                            </div>

                            {/* Content */}
                            <div className="flex-1 flex flex-col">
                                <div className="text-primary font-mono text-[9px] mb-2 uppercase font-black tracking-[0.2em]">{item.series}</div>
                                <h3 className="font-display font-black text-lg text-white mb-2 leading-tight line-clamp-2 uppercase">
                                    {item.name}
                                </h3>
                                <div className="text-primary font-mono font-black text-xl mt-auto mb-6 tracking-tighter">
                                    {formatPrice(item.price)}
                                </div>
                                <button 
                                    onClick={() => handleMoveToCart(item)}
                                    className="w-full py-4 bg-primary text-bg rounded-xl font-display font-black tracking-[0.2em] text-[10px] hover:shadow-glow-cyan transition-all active:scale-[0.98] flex items-center justify-center gap-3 uppercase"
                                >
                                    <ShoppingBag size={18} /> MOVE_TO_CART
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
