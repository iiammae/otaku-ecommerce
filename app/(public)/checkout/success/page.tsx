"use client";

import React, { useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useCart } from '@/context/CartContext';
import { CheckCircle2, Package2, ShoppingBasket } from 'lucide-react';
import Link from 'next/link';

function SuccessContent() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const { clearCart } = useCart();
    const orderId = React.useMemo(() => {
        return searchParams.get('orderId') || `OTK-${Math.floor(1000 + Math.random() * 9000)}-X0`;
    }, [searchParams]);

    useEffect(() => {
        // Clear cart when landing on success page
        clearCart();
    }, [clearCart]);

    return (
        <div className="font-body text-text h-screen flex items-center justify-center p-6 overflow-hidden relative">
            
            {/* Background Layer matching custom CSS */}
            <div className="fixed inset-0 pointer-events-none z-[-1] opacity-60" style={{ 
                backgroundImage: `
                    radial-gradient(circle at 50% 50%, rgba(83, 221, 252, 0.15) 0%, transparent 50%),
                    radial-gradient(circle at 100% 100%, rgba(236, 124, 253, 0.1) 0%, transparent 40%),
                    url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='28' height='49' viewBox='0 0 28 49'%3E%3Cg fill-rule='evenodd'%3E%3Cg id='hexagons' fill='%2353ddfc' fill-opacity='0.04' fill-rule='nonzero'%3E%3Cpath d='M13.99 9.25l13 7.5v15l-13 7.5L1 31.75v-15l12.99-7.5zM3 17.91v12.68l10.99 6.34 11-6.35V17.91l-11-6.34L3 17.91zM0 15l12.98-7.5V0h-2v6.35L0 12.69v2.31zm0 19l12.98 7.5V49h-2v-6.35L0 36.31v-2.31zm28-19L15.02 7.5V0h2v6.35L28 12.69v2.31zm0 19L15.02 41.5V49h2v-6.35L28 36.31v-2.31z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")
                `
            }}></div>

            {/* Decorative Confetti Particles */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden z-[1]">
                <div className="absolute top-1/4 left-1/4 w-3 h-3 bg-primary rotate-45 opacity-60"></div>
                <div className="absolute top-1/3 right-1/4 w-2 h-4 bg-accent -rotate-12 opacity-60"></div>
                <div className="absolute bottom-1/4 left-1/3 w-4 h-2 bg-accent rotate-90 opacity-60"></div>
                <div className="absolute bottom-1/3 right-1/3 w-3 h-3 bg-primary rotate-12 opacity-60"></div>
                <div className="absolute top-2/3 right-10 w-2 h-2 bg-primary rotate-45 opacity-40"></div>
                <div className="absolute top-10 left-10 w-4 h-4 bg-accent rounded-full opacity-30"></div>
            </div>

            {/* Main Content Canvas */}
            <main className="max-w-2xl w-full flex flex-col items-center text-center z-10 pt-20">
                {/* Animated-style Checkmark Container */}
                <div className="relative mb-8">
                    <div className="w-32 h-32 md:w-40 md:h-40 rounded-full bg-surface/60 backdrop-blur-md flex items-center justify-center border border-primary/20 shadow-[0_0_15px_rgba(83,221,252,0.4)]">
                        <CheckCircle2 className="text-primary w-24 h-24 md:w-28 md:h-28" />
                    </div>
                    {/* Surrounding Glow Orbs */}
                    <div className="absolute -top-4 -right-4 w-8 h-8 bg-primary/20 rounded-full blur-xl pointer-events-none"></div>
                    <div className="absolute -bottom-2 -left-6 w-12 h-12 bg-accent/10 rounded-full blur-xl pointer-events-none"></div>
                </div>

                {/* Success Heading */}
                <h1 className="font-display font-black text-4xl md:text-5xl lg:text-6xl text-text leading-tight tracking-tighter mb-4">
                    Your loot has been secured.
                </h1>

                {/* Technical Metadata Section */}
                <div className="flex flex-col flex-1 items-center gap-2 mb-10 w-full">
                    <div className="flex items-center gap-3 bg-surface/40 backdrop-blur-md px-6 py-2 rounded-full border border-white/10 mb-4 inline-flex">
                        <span className="font-mono text-xs text-muted tracking-widest uppercase">ORDER_ID</span>
                        <span className="font-mono text-lg md:text-xl font-bold text-primary tracking-tight">{orderId}</span>
                    </div>
                    <p className="text-muted max-w-md text-sm md:text-base leading-relaxed">
                        Check your email for the confirmation protocol. Our androids are already processing your shipment for deployment.
                    </p>
                </div>

                {/* Action Matrix */}
                <div className="flex flex-col sm:flex-row items-center gap-4 w-full justify-center mt-4">
                    <Link href="/vault" className="w-full sm:w-auto px-8 py-4 bg-primary text-bg font-display font-bold rounded-full hover:bg-primary/80 active:scale-95 transition-all duration-300 flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(83,221,252,0.3)]">
                        <Package2 size={20} />
                        View My Vault
                    </Link>
                    <Link href="/products" className="w-full sm:w-auto px-8 py-4 bg-transparent border border-white/10 text-text font-display font-semibold rounded-full hover:bg-surface-highest hover:border-primary/50 active:scale-95 transition-all duration-300 flex items-center justify-center gap-2 backdrop-blur-sm">
                        <ShoppingBasket size={20} />
                        Continue Shopping
                    </Link>
                </div>
            </main>
        </div>
    );
}

export default function OrderSuccessPage() {
    return (
        <Suspense fallback={<div>Loading Success Terminal...</div>}>
            <SuccessContent />
        </Suspense>
    );
}
