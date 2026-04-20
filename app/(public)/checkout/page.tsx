"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useCart } from '@/context/CartContext';
import { useOrders } from '@/context/OrderContext';
import { useVault } from '@/context/VaultContext';
import { useAuth } from '@/context/AuthContext';
import { formatPrice } from '@/lib/utils/formatPrice';
import { ShoppingBag, Truck, CreditCard, ClipboardCheck, Zap, Package2, ShieldCheck, ChevronsRight } from 'lucide-react';
import Link from 'next/link';
import { useEffect } from 'react';

export default function CheckoutPage() {
    const { cartItems, cartTotal, clearCart } = useCart();
    const { addOrder } = useOrders();
    const { purchaseBoxes } = useVault();
    const { isAuthenticated } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (!isAuthenticated) {
            router.push('/login?redirect=/checkout');
        }
    }, [isAuthenticated, router]);

    const [shippingTier, setShippingTier] = useState<'standard' | 'express' | 'collector'>('collector');
    const [paymentMethod, setPaymentMethod] = useState<'full' | 'bnpl' | 'gcash' | 'maya'>('full');
    const [isProcessing, setIsProcessing] = useState(false);

    const logFee = shippingTier === 'standard' ? 0 : shippingTier === 'express' ? 250 : 450;
    const tax = cartTotal * 0.12; 
    const finalTotal = cartTotal + logFee + tax;

    const handlePlaceOrder = (e: React.FormEvent) => {
        e.preventDefault();
        setIsProcessing(true);
        
        const orderId = `OTK-${Math.floor(1000 + Math.random() * 9000)}-X0`;
        const newOrder = {
            id: orderId,
            date: new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }).toUpperCase(),
            status: 'In Transit' as const,
            total: finalTotal,
            items: cartItems.map(item => ({
                id: item.product.id,
                name: item.product.name,
                variant: item.product.series,
                price: item.product.price,
                quantity: item.quantity,
                image: item.product.imageUrl
            }))
        };
        addOrder(newOrder);

        // Handle blind boxes
        const blindBoxesBought = cartItems
            .filter(item => item.product.isBlindBox && item.product.blindBoxData)
            .flatMap(item => Array(item.quantity).fill(item.product.blindBoxData));
            
        if (blindBoxesBought.length > 0) {
            purchaseBoxes(blindBoxesBought);
        }

        // Simulate API call
        setTimeout(() => {
            clearCart();
            router.push(`/checkout/success?orderId=${orderId}`);
        }, 1500);
    };

    if (cartItems.length === 0 && !isProcessing) {
        return (
            <div className="min-h-screen flex items-center justify-center font-display text-text">
                <div className="text-center">
                    <h2 className="text-2xl font-bold mb-4">Your vault is empty</h2>
                    <Link href="/products" className="text-primary hover:underline">Return to Shop</Link>
                </div>
            </div>
        );
    }

    if (cartItems.length === 0 && isProcessing) {
        return (
            <div className="min-h-screen flex items-center justify-center font-display text-primary">
                <div className="flex flex-col items-center gap-4">
                    <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
                    <span className="font-mono uppercase tracking-widest text-xs">Securing Order Assets...</span>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen pt-24 pb-20 px-6 max-w-7xl mx-auto flex flex-col lg:flex-row gap-12 font-body text-text overflow-hidden relative">
            <div className="fixed inset-0 pointer-events-none opacity-20 z-[-1]" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cpath d=\'M30 0l25.98 15v30L30 60 4.02 45V15z\' fill-opacity=\'0.04\' fill=\'%2353ddfc\' fill-rule=\'evenodd\'/%3E%3C/svg%3E")' }}></div>
            
            {/* Sidebar Navigation */}
            <aside className="hidden lg:flex flex-col h-fit sticky top-24 w-64 border-r border-primary/10 bg-surface/40 backdrop-blur-2xl z-10 rounded-2xl">
                <div className="p-6">
                    <div className="text-xl font-bold text-primary font-display mb-1">CHECKOUT_PROTOCOL</div>
                    <div className="text-[10px] font-mono text-muted uppercase tracking-[0.2em]">Verified Secure Connection</div>
                </div>
                <div className="flex-1 space-y-2 px-4 pb-6">
                    <Link href="/cart" className="flex items-center gap-3 px-4 py-3 text-muted hover:bg-primary/5 hover:text-primary transition-all cursor-pointer rounded-r-full">
                        <ShoppingBag size={14} />
                        <span className="font-mono text-xs uppercase tracking-widest">Cart</span>
                    </Link>
                    <div className="flex items-center gap-3 px-4 py-3 text-primary font-bold bg-primary/10 rounded-r-full scale-x-105 origin-left transition-all">
                        <Truck size={14} />
                        <span className="font-mono text-xs uppercase tracking-widest">Shipping</span>
                    </div>
                    <div className="flex items-center gap-3 px-4 py-3 text-muted cursor-not-allowed">
                        <CreditCard size={14} />
                        <span className="font-mono text-xs uppercase tracking-widest">Payment</span>
                    </div>
                    <div className="flex items-center gap-3 px-4 py-3 text-muted cursor-not-allowed">
                        <ClipboardCheck size={14} />
                        <span className="font-mono text-xs uppercase tracking-widest">Review</span>
                    </div>
                </div>
            </aside>

            {/* Main Content Area */}
            <div className="flex-1 z-10">
                <div className="mb-12 flex justify-between items-center max-w-2xl font-mono text-xs tracking-tighter">
                    <div className="flex flex-col gap-2 flex-1">
                        <span className="text-primary font-bold">01 SHIPPING</span>
                        <div className="h-1 w-full bg-primary rounded-full shadow-glow-cyan"></div>
                    </div>
                    <div className="flex flex-col gap-2 flex-1 items-center px-4">
                        <span className="text-muted">02 PAYMENT</span>
                        <div className="h-1 w-full bg-surface-highest rounded-full"></div>
                    </div>
                    <div className="flex flex-col gap-2 flex-1 items-end">
                        <span className="text-muted">03 CONFIRM</span>
                        <div className="h-1 w-full bg-surface-highest rounded-full"></div>
                    </div>
                </div>

                <form onSubmit={handlePlaceOrder} className="space-y-12">
                    <div className="space-y-6">
                        <h2 className="text-3xl font-display font-bold tracking-tight">Shipping_Address</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="col-span-1 md:col-span-2 space-y-1">
                                <label className="text-[10px] font-mono text-muted uppercase px-2">Region</label>
                                <input required className="w-full bg-bg border border-white/10 text-text focus:ring-1 focus:ring-primary focus:border-primary rounded-lg p-3 font-body outline-none" placeholder="NCR / Region IV-A" type="text" />
                            </div>
                            <div className="space-y-1">
                                <label className="text-[10px] font-mono text-muted uppercase px-2">City / Municipality</label>
                                <input required className="w-full bg-bg border border-white/10 text-text focus:ring-1 focus:ring-primary focus:border-primary rounded-lg p-3 font-body outline-none" placeholder="Quezon City" type="text" />
                            </div>
                            <div className="space-y-1">
                                <label className="text-[10px] font-mono text-muted uppercase px-2">ZIP Code</label>
                                <input required className="w-full bg-bg border border-white/10 text-text focus:ring-1 focus:ring-primary focus:border-primary rounded-lg p-3 font-mono outline-none" placeholder="1103" type="text" />
                            </div>
                            <div className="col-span-1 md:col-span-2 space-y-1">
                                <label className="text-[10px] font-mono text-muted uppercase px-2">Street Address</label>
                                <input required className="w-full bg-bg border border-white/10 text-text focus:ring-1 focus:ring-primary focus:border-primary rounded-lg p-3 font-body outline-none" placeholder="Unit 101, Cyber-Tower Alpha" type="text" />
                            </div>
                            <div className="col-span-1 md:col-span-2 space-y-1">
                                <label className="text-[10px] font-mono text-muted uppercase px-2">Contact Number</label>
                                <input required className="w-full bg-bg border border-white/10 text-text focus:ring-1 focus:ring-primary focus:border-primary rounded-lg p-3 font-mono outline-none" placeholder="+63 9XX XXX XXXX" type="tel" />
                            </div>
                        </div>
                    </div>

                    <div className="space-y-6">
                        <h2 className="text-3xl font-display font-bold tracking-tight">Delivery_Tier</h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            {[
                                { id: 'standard', name: 'Standard', desc: '5-7 Business Days', price: 'FREE', sub: 'Default neural transport system.', icon: Truck },
                                { id: 'express', name: 'Express', desc: '24-48 Hour Protocol', price: '₱250.00', sub: 'Prioritized queue processing.', icon: Zap },
                                { id: 'collector', name: 'Collector-Grade', desc: 'Max Protection', price: '₱450.00', sub: 'Double-boxed with impact damping.', icon: Package2, recommended: true }
                            ].map(tier => {
                                const Icon = tier.icon;
                                const isActive = shippingTier === tier.id;
                                return (
                                    <div 
                                        key={tier.id} 
                                        onClick={() => setShippingTier(tier.id as any)}
                                        className={`p-6 rounded-xl cursor-pointer transition-all relative overflow-hidden group ${
                                            isActive ? 'bg-primary/5 border-2 border-primary/50 shadow-[0_0_20px_rgba(83,221,252,0.1)]' : 'bg-surface border border-white/10 hover:border-primary/30'
                                        }`}
                                    >
                                        {tier.recommended && (
                                            <div className="absolute top-0 right-0 bg-primary text-bg px-3 py-1 text-[8px] font-bold uppercase tracking-widest font-mono">Recommended</div>
                                        )}
                                        <div className="flex justify-between mb-4">
                                            <Icon size={20} className={isActive ? 'text-primary' : 'text-muted group-hover:text-primary'} />
                                            <span className={`font-mono text-sm ${isActive ? 'text-primary font-bold' : 'text-primary'}`}>{tier.price}</span>
                                        </div>
                                        <h3 className="font-display font-bold text-lg mb-1">{tier.name}</h3>
                                        <p className={`text-xs mb-4 ${isActive ? 'text-primary' : 'text-muted'}`}>{tier.desc}</p>
                                        <p className="text-[10px] text-muted leading-relaxed uppercase tracking-tighter">{tier.sub}</p>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    <div className="space-y-6">
                        <h2 className="text-3xl font-display font-bold tracking-tight">Settlement_Method</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {[
                                { id: 'full', name: 'Full Payment', desc: 'Immediate settlement', icon: CreditCard, color: 'text-primary', bg: 'bg-primary/10' },
                                { id: 'bnpl', name: '3-Installment BNPL', desc: '0% APR Interest', icon: CreditCard, color: 'text-accent', bg: 'bg-accent/10', extra: true },
                                { id: 'gcash', name: 'GCash E-Wallet', desc: 'Verified Ph account required', badge: 'GCash', color: 'text-[#0057FF]', bg: 'bg-[#0057FF]/10' },
                                { id: 'maya', name: 'Maya Wallet', desc: 'Real-time confirmation', badge: 'Maya', color: 'text-[#6BFF00]', bg: 'bg-[#6BFF00]/10' },
                            ].map(pay => {
                                const Icon = pay.icon || CreditCard;
                                const isActive = paymentMethod === pay.id;
                                return (
                                    <div 
                                        key={pay.id}
                                        onClick={() => setPaymentMethod(pay.id as any)}
                                        className={`p-5 rounded-xl border flex items-center gap-4 cursor-pointer transition-colors ${
                                            isActive ? `bg-surface-highest` : 'bg-surface border-white/10 hover:bg-surface-highest'
                                        }`}
                                        style={isActive ? { borderColor: pay.color.startsWith('text-[#') ? pay.color.replace('text-', '') : 'var(--clr-primary)' } : {}}
                                    >
                                        <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${pay.bg}`}>
                                            {pay.badge ? (
                                                <span className={`text-xs font-black font-mono ${pay.color}`}>{pay.badge}</span>
                                            ) : (
                                                <Icon size={20} className={pay.color} />
                                            )}
                                        </div>
                                        <div>
                                            <h4 className="font-display font-bold text-sm">{pay.name}</h4>
                                            <p className={`text-[10px] uppercase font-mono tracking-tighter ${isActive ? pay.color : 'text-muted'}`}>{pay.desc}</p>
                                            {pay.extra && (
                                                <div className="mt-2 flex gap-2">
                                                    <div className="px-2 py-0.5 bg-accent/20 text-accent text-[8px] font-mono border border-accent/20">OCT 15</div>
                                                    <div className="px-2 py-0.5 bg-accent/20 text-accent text-[8px] font-mono border border-accent/20">NOV 15</div>
                                                    <div className="px-2 py-0.5 bg-accent/20 text-accent text-[8px] font-mono border border-accent/20">DEC 15</div>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                    
                    <button type="submit" className="hidden" id="submitBtn"></button>
                </form>
            </div>

            <aside className="w-full lg:w-[400px] shrink-0 z-10">
                <div className="sticky top-24 space-y-6">
                    <div className="bg-surface/50 backdrop-blur-xl p-8 rounded-2xl border border-white/10 shadow-2xl relative overflow-hidden">
                        <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary/10 blur-[80px] rounded-full pointer-events-none"></div>
                        <h2 className="text-xl font-display font-black mb-6 uppercase tracking-widest border-b border-white/10 pb-4">Order_Manifest</h2>
                        
                        <div className="space-y-6 mb-8 max-h-[350px] overflow-y-auto pr-2 scrollbar-hide">
                            {cartItems.map(item => (
                                <div key={item.product.id} className="flex gap-4 group">
                                    <div className="w-16 h-16 bg-surface rounded-lg border border-white/5 overflow-hidden shrink-0">
                                        <img src={item.product.imageUrl} alt={item.product.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
                                    </div>
                                    <div className="flex-1">
                                        <h4 className="text-xs font-display font-bold uppercase tracking-tight line-clamp-1">{item.product.name}</h4>
                                        <p className="text-[10px] font-mono text-muted mt-1">QTY: {item.quantity.toString().padStart(2, '0')}</p>
                                        <p className="text-xs font-mono text-primary mt-1 text-right">{formatPrice(item.product.price * item.quantity)}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="space-y-3 border-t border-white/10 pt-6 font-mono text-xs">
                            <div className="flex justify-between text-muted">
                                <span>Subtotal</span>
                                <span className="text-text">{formatPrice(cartTotal)}</span>
                            </div>
                            <div className="flex justify-between text-muted">
                                <span>Logistics Fee</span>
                                <span className="text-text">{formatPrice(logFee)}</span>
                            </div>
                            <div className="flex justify-between text-muted">
                                <span>Tax Protocols</span>
                                <span className="text-text">{formatPrice(tax)}</span>
                            </div>
                            <div className="flex justify-between pt-4 mt-2 border-t border-primary/20">
                                <span className="text-primary font-bold uppercase tracking-widest text-sm">Grand_Total</span>
                                <span className="text-2xl font-black text-primary tracking-tighter">{formatPrice(finalTotal)}</span>
                            </div>
                        </div>

                        <button 
                            disabled={isProcessing}
                            onClick={() => document.getElementById('submitBtn')?.click()}
                            className="w-full mt-8 bg-primary hover:bg-primary/80 text-bg font-display font-bold py-4 rounded-full flex items-center justify-center gap-2 active:scale-[0.98] transition-all shadow-glow-cyan disabled:shadow-none disabled:bg-primary/50 relative overflow-hidden"
                        >
                            {isProcessing ? 'PROCESSING...' : (
                                <>
                                    PLACE_ORDER
                                    <ChevronsRight size={20} />
                                </>
                            )}
                        </button>
                        <div className="mt-6 flex items-center justify-center gap-2 opacity-50">
                            <ShieldCheck size={12} />
                            <span className="text-[8px] font-mono uppercase tracking-widest">End-to-End Encryption Active</span>
                        </div>
                    </div>
                </div>
            </aside>
        </div>
    );
}
