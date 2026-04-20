"use client";

import React from 'react';
import { useRouter } from 'next/navigation';
import { useCart } from '@/context/CartContext';
import { formatPrice } from '@/lib/utils/formatPrice';
import { Trash2, Plus, Minus, Timer, Package2, Wallet, ShieldCheck, Shield, ShoppingBag, Truck, CreditCard as CreditCardIcon } from 'lucide-react';
import Link from 'next/link';

export default function CartPage() {
    const { cartItems, updateQuantity, removeFromCart, cartTotal, itemCount } = useCart();
    const router = useRouter();

    const shipping = cartTotal > 0 ? 450 : 0;
    const finalTotal = cartTotal + shipping;

    const showWarehouseHold = true;

    return (
        <div className="min-h-screen pt-24 pb-20 px-6 max-w-7xl mx-auto relative z-10 w-full overflow-hidden font-body">
            {/* Hexagonal Background Overlay */}
            <div className="fixed inset-0 pointer-events-none opacity-40 z-[-1]" style={{ maskImage: 'radial-gradient(circle, white, transparent)', backgroundImage: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'28\' height=\'49\' viewBox=\'0 0 28 49\'%3E%3Cpath fill=\'%2353ddfc\' fill-opacity=\'0.05\' d=\'M13.99 9.25l13 7.5v15l-13 7.5L1 31.75v-15l12.99-7.5zM3 17.91v12.18l10.99 6.34 11-6.34V17.91L14 11.57 3 17.91z\'/%3E%3C/svg%3E")' }}></div>
            
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 relative z-10">
                {/* Left 65%: Item List Section */}
                <section className="lg:col-span-8 flex flex-col gap-6">
                    <div className="flex items-center justify-between mb-2">
                        <h1 className="text-3xl font-black font-display tracking-tight text-white">
                            YOUR_VAULT_DEPOSIT <span className="text-primaryDim text-lg align-top ml-2">[{itemCount.toString().padStart(2, '0')}]</span>
                        </h1>
                        <div className="text-xs font-mono text-muted uppercase tracking-widest">Protocol: Secure_Checkout</div>
                    </div>

                    {/* Item Container */}
                    <div className="glass-panel rounded-2xl p-6 flex flex-col gap-8 bg-surface/40 backdrop-blur-md border border-white/10">
                        {cartItems.length === 0 ? (
                            <div className="py-20 text-center flex flex-col items-center opacity-60">
                                <Package2 size={64} className="mb-4 text-muted" />
                                <h3 className="font-display font-bold text-2xl mb-2">VAULT IS EMPTY</h3>
                                <p className="font-mono text-xs uppercase tracking-widest">Awaiting new acquisitions...</p>
                                <Link href="/products" className="mt-8 px-8 py-3 rounded-full border border-primary text-primary hover:bg-primary/10 transition-colors font-display font-bold uppercase">
                                    Return to Catalog
                                </Link>
                            </div>
                        ) : (
                            cartItems.map((item, index) => (
                                <React.Fragment key={item.product.id}>
                                    <div className="flex flex-col md:flex-row gap-6 relative group">
                                        <div onClick={() => router.push(`/products/${item.product.id}`)} className="cursor-pointer w-full md:w-32 h-32 rounded-xl overflow-hidden bg-surface flex-shrink-0">
                                            <img alt={item.product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" src={item.product.imageUrl.replace('/src/assets/', '/')} />
                                        </div>
                                        
                                        <div className="flex-grow flex flex-col justify-between">
                                            <div>
                                                <div className="flex justify-between items-start">
                                                    <div>
                                                        <h3 className="text-xl font-bold font-display text-text leading-none">{item.product.name}</h3>
                                                        <span className="inline-block mt-2 px-2 py-0.5 bg-surface text-[10px] font-mono text-primary rounded uppercase border border-white/10">
                                                            FRANCHISE: {item.product.franchise.replace('-', '_')}
                                                        </span>
                                                    </div>
                                                    <button onClick={() => removeFromCart(item.product.id)} className="text-muted hover:text-red-500 transition-colors p-2 -mr-2 -mt-2">
                                                        <Trash2 size={20} />
                                                    </button>
                                                </div>
                                                
                                                <div className="mt-3 flex items-center gap-2 text-accent">
                                                    <Timer size={14} />
                                                    <span className="font-mono text-xs font-bold uppercase tracking-wider">Reserved 04:32</span>
                                                </div>
                                            </div>
                                            
                                            <div className="flex items-center justify-between mt-4">
                                                <div className="flex items-center bg-surface rounded-full p-1 border border-white/10">
                                                    <button onClick={() => updateQuantity(item.product.id, item.quantity - 1)} className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-primary/20 text-primary transition-colors">
                                                        <Minus size={14} />
                                                    </button>
                                                    <span className="px-4 font-mono font-bold text-sm min-w-[3rem] text-center">{item.quantity.toString().padStart(2, '0')}</span>
                                                    <button onClick={() => updateQuantity(item.product.id, item.quantity + 1)} className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-primary/20 text-primary transition-colors">
                                                        <Plus size={14} />
                                                    </button>
                                                </div>
                                                <div className="text-2xl font-bold font-mono text-text">{formatPrice(item.product.price * item.quantity)}</div>
                                            </div>
                                        </div>
                                    </div>

                                    {index < cartItems.length - 1 && (
                                        <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
                                    )}
                                </React.Fragment>
                            ))
                        )}
                    </div>

                    {/* Warehouse Hold Section Mock */}
                    {showWarehouseHold && (
                        <div className="glass-panel border border-cyan-500/30 rounded-2xl p-6 bg-gradient-to-br from-cyan-950/20 to-transparent">
                            <div className="flex items-center gap-3 mb-4">
                                <Package2 size={20} className="text-primary" />
                                <h2 className="text-lg font-black font-display text-white tracking-widest uppercase">Warehouse Hold Batch</h2>
                            </div>
                            <div className="flex flex-col md:flex-row gap-6 opacity-60 hover:opacity-100 transition-opacity">
                                <div className="w-20 h-20 rounded-lg overflow-hidden bg-surface flex-shrink-0 grayscale hover:grayscale-0 transition-all">
                                    <img alt="Nezuko" className="w-full h-full object-cover" src="/images/products/nezuko.webp" />
                                </div>
                                <div className="flex-grow grid grid-cols-2 md:grid-cols-4 gap-4">
                                    <div className="col-span-2">
                                        <div className="text-sm font-bold text-white mb-1">Nezuko Kamado - Blood Demon Art Ver.</div>
                                        <div className="text-[10px] font-mono text-muted uppercase tracking-wider">Status: Awaiting Dispatch</div>
                                    </div>
                                    <div>
                                        <div className="text-[10px] font-mono text-muted uppercase tracking-widest mb-1">Batch ID</div>
                                        <div className="text-xs font-mono font-bold text-primary">#004</div>
                                    </div>
                                    <div>
                                        <div className="text-[10px] font-mono text-muted uppercase tracking-widest mb-1">Est. Release</div>
                                        <div className="text-xs font-mono font-bold text-primary">Q3 2026</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </section>

                {/* Right 35%: Order Summary Section */}
                <aside className="lg:col-span-4 h-fit sticky top-24">
                    <div className="glass-panel rounded-2xl p-6 shadow-2xl flex flex-col gap-6 bg-surface/60 backdrop-blur-xl border border-white/10">
                        <h2 className="text-xl font-black font-display text-white uppercase tracking-tighter">Order_Summary</h2>
                        
                        <div className="flex flex-col gap-4">
                            <div className="flex justify-between items-center text-sm">
                                <span className="text-muted font-medium">Subtotal</span>
                                <span className="text-text font-mono font-bold">{formatPrice(cartTotal)}</span>
                            </div>
                            <div className="flex justify-between items-center text-sm">
                                <span className="text-muted font-medium">Shipping (Est.)</span>
                                <span className="text-text font-mono font-bold">{cartTotal > 0 ? formatPrice(shipping) : '₱0'}</span>
                            </div>

                            <div className="flex items-center justify-between bg-surface p-3 rounded-xl border border-white/5 mt-2">
                                <div className="flex items-center gap-3">
                                    <Package2 size={16} className="text-accent" />
                                    <div>
                                        <div className="text-[10px] font-bold text-text uppercase leading-none">Collector Packaging</div>
                                        <div className="text-[10px] font-mono text-accent mt-1">+₱150</div>
                                    </div>
                                </div>
                                <div className="w-10 h-5 bg-accent/30 rounded-full relative cursor-pointer flex items-center justify-end px-1">
                                    <div className="w-3 h-3 bg-accent rounded-full"></div>
                                </div>
                            </div>

                            <div className="flex gap-2 mt-2">
                                <input 
                                    className="flex-grow bg-bg border border-white/10 rounded-full px-4 py-2 text-xs font-mono text-text focus:outline-none focus:border-primary transition-colors placeholder:text-muted uppercase" 
                                    placeholder="PROMO_CODE" 
                                    type="text" 
                                />
                                <button className="bg-surface text-primary px-4 py-2 rounded-full text-xs font-bold font-display hover:bg-primary hover:text-bg transition-all active:scale-95 border border-white/5">
                                    APPLY
                                </button>
                            </div>

                            {cartTotal > 0 && (
                                <div className="bg-surface rounded-xl p-4 border border-primary/20 mt-2">
                                    <div className="flex items-center justify-between mb-3">
                                        <div className="flex items-center gap-2">
                                            <Wallet size={14} className="text-primary" />
                                            <span className="text-[10px] font-bold text-text uppercase tracking-widest">Installment Plan</span>
                                        </div>
                                        <div className="w-8 h-4 bg-white/10 rounded-full relative cursor-pointer">
                                            <div className="absolute left-1 top-1 w-2 h-2 bg-white/30 rounded-full"></div>
                                        </div>
                                    </div>
                                    <div className="flex justify-between items-end">
                                        <span className="text-[10px] text-muted leading-tight">Pay in 3 parts with 0% interest.<br/>Approval required.</span>
                                        <div className="text-right">
                                            <div className="text-xs font-mono text-muted line-through">{formatPrice(finalTotal)}</div>
                                            <div className="text-lg font-bold font-mono text-primary">{formatPrice(finalTotal / 3)} <span className="text-[10px] text-muted">× 3</span></div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            <div className="pt-4 border-t border-white/10 mt-2">
                                <div className="flex justify-between items-center mb-6">
                                    <span className="text-lg font-black font-display text-white tracking-tight uppercase">Total_Due</span>
                                    <span className="text-3xl font-black font-mono text-white">{formatPrice(finalTotal)}</span>
                                </div>
                                <button 
                                    disabled={cartItems.length === 0}
                                    onClick={() => router.push('/checkout')}
                                    className="w-full bg-primary disabled:bg-primary/20 disabled:text-text/50 disabled:cursor-not-allowed text-bg font-black font-display py-4 rounded-full text-lg tracking-tighter uppercase shadow-[0_0_20px_rgba(83,221,252,0.4)] disabled:shadow-none hover:shadow-[0_0_30px_rgba(83,221,252,0.6)] hover:scale-[1.02] active:scale-95 transition-all"
                                >
                                    Proceed to Checkout
                                </button>
                            </div>

                            {/* Security Badge Row */}
                            <div className="flex items-center justify-center gap-6 pt-4">
                                <div className="flex items-center gap-1.5 opacity-50 hover:opacity-100 transition-all cursor-default">
                                    <ShieldCheck size={14} />
                                    <span className="text-[9px] font-mono font-bold uppercase tracking-widest">SSL_SECURED</span>
                                </div>
                                <div className="flex items-center gap-1.5 opacity-50 hover:opacity-100 transition-all cursor-default">
                                    <Shield size={14} />
                                    <span className="text-[9px] font-mono font-bold uppercase tracking-widest">BUYER_PROTECT</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* SideNavBar Contextual Protocol */}
                    <div className="hidden lg:flex flex-col mt-8 space-y-4">
                        <div className="flex items-center gap-4 px-4 py-3 bg-primary/10 text-primary rounded-r-full scale-x-105 origin-left transition-all font-mono font-bold text-xs uppercase tracking-widest">
                            <ShoppingBag size={18} />
                            <span>01. Cart</span>
                        </div>
                        <div className="flex items-center gap-4 px-4 py-3 text-muted font-mono text-xs uppercase tracking-widest hover:bg-primary/5 hover:text-primary/70 transition-all cursor-not-allowed">
                            <Truck size={18} />
                            <span>02. Shipping</span>
                        </div>
                        <div className="flex items-center gap-4 px-4 py-3 text-muted font-mono text-xs uppercase tracking-widest hover:bg-primary/5 hover:text-primary/70 transition-all cursor-not-allowed">
                            <CreditCardIcon size={18} />
                            <span>03. Payment</span>
                        </div>
                    </div>
                </aside>
            </div>
        </div>
    );
}
