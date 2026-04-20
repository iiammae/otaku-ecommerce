"use client";

import React, { useState } from 'react';
import { Search, ChevronUp, ChevronDown, ExternalLink, CreditCard, Truck, Star, Package2 } from 'lucide-react';
import { useOrders } from '@/context/OrderContext';
import { formatPrice } from '@/lib/utils/formatPrice';

type OrderStatus = 'Shipped' | 'In Transit' | 'Delivered' | 'Cancelled';

interface OrderItem {
    id: string;
    name: string;
    variant: string;
    price: number;
    quantity: number;
    image: string;
}

interface Order {
    id: string;
    date: string;
    status: OrderStatus;
    total: number;
    items: OrderItem[];
    address?: {
        name: string;
        details: string;
    };
    payment?: {
        method: string;
        last4: string;
    };
    tracking?: string;
}

const mockOrders: Order[] = [
    {
        id: 'OTK-7729-X0',
        date: 'NOV 02, 2026',
        status: 'In Transit',
        total: 8200.50,
        address: {
            name: 'Arisaka Neo-Tokyo Precinct',
            details: 'Unit 402, Neon Plaza Tower B\nShibuya District, Tokyo-3\nJP-150-0002'
        },
        payment: {
            method: 'MAYA',
            last4: '9012'
        },
        tracking: 'LT-TRK-7882299-JP',
        items: [
            {
                id: '1',
                name: 'Cyberpunk: Edgerunners OST Vinyl',
                variant: 'CHASE EDITION / LTD-500',
                price: 4500.00,
                quantity: 1,
                image: '/mocks/cyberpunk_vinyl_1775988833871.png'
            },
            {
                id: '2',
                name: 'Modular Mech-Hinge Articulated Set',
                variant: 'TIER_2 UPGRADE KIT',
                price: 3700.50,
                quantity: 2,
                image: '/mocks/mech_kit_1775988998423.png'
            }
        ]
    },
    {
        id: 'OTK-8821-V4',
        date: 'OCT 24, 2026',
        status: 'Shipped',
        total: 12450.00,
        items: [
            {
                id: '3',
                name: 'Neon Genesis Evangelion Watch',
                variant: 'UNIT-01 EDITION',
                price: 12450.00,
                quantity: 1,
                image: '/mocks/eva_watch_1775989018289.png'
            }
        ]
    },
    {
        id: 'OTK-6612-L9',
        date: 'OCT 12, 2026',
        status: 'Delivered',
        total: 2100.00,
        items: [
            {
                id: '4',
                name: 'Vintage Holographic Cassette',
                variant: 'STANDARD EDITION',
                price: 2100.00,
                quantity: 1,
                image: '/mocks/holo_cassette_1775989042186.png'
            }
        ]
    },
    {
        id: 'OTK-9901-B2',
        date: 'OCT 05, 2026',
        status: 'Cancelled',
        total: 18900.00,
        items: [
            {
                id: '5',
                name: 'Designer High-Top Sneakers',
                variant: 'CYAN NEON SOLE',
                price: 18900.00,
                quantity: 1,
                image: '/mocks/neon_sneakers_1775989063578.png'
            }
        ]
    }
];

export default function OrdersPage() {
    const { orders } = useOrders();
    // Default expanded to the most recent actual order if it exists, otherwise the mock one
    const [expandedOrder, setExpandedOrder] = useState<string | null>(orders.length > 0 ? orders[0].id : 'OTK-7729-X0');
    const [searchQuery, setSearchQuery] = useState('');

    const allOrders = [...orders, ...mockOrders] as Order[];

    const toggleOrder = (id: string) => {
        if (expandedOrder === id) {
            setExpandedOrder(null);
        } else {
            setExpandedOrder(id);
        }
    };

    const getStatusStyle = (status: OrderStatus) => {
        switch (status) {
            case 'In Transit': return 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20';
            case 'Shipped': return 'bg-primary/10 text-primary border-primary/20';
            case 'Delivered': return 'bg-green-500/10 text-green-400 border-green-500/20';
            case 'Cancelled': return 'bg-red-500/10 text-red-500 border-red-500/20';
            default: return 'bg-white/10 text-white border-white/20';
        }
    };

    return (
        <div className="pt-24 px-8 pb-20 w-full lg:max-w-6xl lg:mx-auto font-body text-text">
            {/* Header Section */}
            <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
                <div>
                    <span className="text-primary font-mono text-[10px] tracking-widest mb-2 block uppercase">Terminal / User / Acquisitions</span>
                    <h2 className="text-4xl md:text-5xl font-display font-black tracking-tighter text-text uppercase leading-none">
                        Vault <span className="text-primary">Acquisitions</span>
                    </h2>
                </div>
                <div className="flex gap-2 w-full md:w-auto">
                    <div className="relative w-full">
                        <input 
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="bg-surface/40 backdrop-blur-md border border-white/10 rounded-full px-6 py-4 text-xs focus:bg-surface focus:ring-1 focus:ring-primary w-full md:w-80 font-mono text-white placeholder-muted tracking-tight outline-none" 
                            placeholder="SEARCH_BY_ID_OR_ITEM..." 
                            type="text" 
                        />
                        <Search className="absolute right-5 top-1/2 -translate-y-1/2 text-muted" size={16} />
                    </div>
                </div>
            </div>

            {/* Order List Container */}
            <div className="space-y-6">
                {allOrders.filter(o => 
                    o.id.toLowerCase().includes(searchQuery.toLowerCase()) || 
                    o.items.some(i => i.name.toLowerCase().includes(searchQuery.toLowerCase()))
                ).map(order => {
                    const isExpanded = expandedOrder === order.id;

                    return (
                        <div 
                            key={order.id} 
                            className={`rounded-2xl transition-all duration-500 overflow-hidden border ${
                                isExpanded 
                                ? 'bg-surface/60 border-primary/30 shadow-[0_0_40px_-10px_rgba(83,221,252,0.2)]' 
                                : 'bg-surface/30 border-white/5 hover:border-white/20'
                            }`}
                        >
                            {/* Summary Header */}
                            <div 
                                className={`p-6 flex flex-wrap items-center gap-6 cursor-pointer ${isExpanded ? 'bg-primary/5' : ''} ${order.status === 'Cancelled' ? 'opacity-60' : ''}`}
                                onClick={() => toggleOrder(order.id)}
                            >
                                <div className="flex-1 min-w-[150px]">
                                    <p className={`text-[9px] uppercase font-display font-black tracking-[0.2em] mb-1 ${isExpanded ? 'text-primary' : 'text-muted'}`}>
                                        {isExpanded ? 'PRIMARY_SIGNAL' : 'Transmission_Seq'}
                                    </p>
                                    <p className={`font-mono font-black tracking-tighter ${isExpanded ? 'text-white text-xl' : 'text-primary text-lg'}`}>
                                        {order.id}
                                    </p>
                                </div>
                                
                                <div className="w-32 hidden sm:block">
                                    <p className="text-[9px] uppercase text-muted font-display font-black tracking-[0.2em] mb-1">Date</p>
                                    <p className="text-xs font-mono font-bold text-text uppercase">{order.date}</p>
                                </div>

                                <div className="w-32 text-center">
                                    <p className="text-[9px] uppercase text-muted font-display font-black tracking-[0.2em] mb-1">Status</p>
                                    <span className={`border px-3 py-1 rounded-full text-[9px] font-black tracking-widest uppercase inline-block ${getStatusStyle(order.status)}`}>
                                        {order.status}
                                    </span>
                                </div>

                                {!isExpanded && (
                                    <div className="flex -space-x-3 overflow-hidden hidden md:flex">
                                        {order.items.map((item, idx) => (
                                            <img 
                                                key={`${order.id}-img-${idx}`}
                                                alt={item.name} 
                                                className={`inline-block h-10 w-10 rounded-full ring-2 ring-bg object-cover ${order.status === 'Cancelled' ? 'grayscale' : ''} transition-all duration-500`} 
                                                src={item.image.startsWith('/') ? item.image : item.image.replace('/src/assets/', '/')} 
                                            />
                                        ))}
                                    </div>
                                )}

                                <div className="w-32 text-right hidden lg:block">
                                    <p className="text-[9px] uppercase text-muted font-display font-black tracking-[0.2em] mb-1">Credit_Cost</p>
                                    <p className={`font-mono text-xl font-black tracking-tighter ${order.status === 'Cancelled' ? 'text-muted line-through' : 'text-primary'}`}>
                                        {formatPrice(order.total)}
                                    </p>
                                </div>

                                <div className="flex justify-end p-2 rounded-full hover:bg-white/5 transition-colors">
                                    {isExpanded ? <ChevronUp size={24} className="text-primary" /> : <ChevronDown size={24} className="text-muted" />}
                                </div>
                            </div>

                            {/* Deep Details Section */}
                            {isExpanded && (
                                <div className="grid grid-cols-1 lg:grid-cols-3 border-t border-white/5 divide-y lg:divide-y-0 lg:divide-x divide-white/5 animate-in slide-in-from-top-4 duration-500">
                                    {/* Left: Address & Payment */}
                                    <div className="p-8 space-y-10 bg-black/10">
                                        <div>
                                            <h4 className="font-display font-black text-[10px] uppercase tracking-[0.2em] text-muted mb-6 flex items-center gap-3">
                                                <Truck size={14} className="text-primary" /> Logistics_Hub
                                            </h4>
                                            <div className="space-y-2">
                                                <p className="text-white font-bold uppercase tracking-tight">{order.address?.name}</p>
                                                <p className="text-muted text-[11px] font-mono leading-relaxed tracking-tight whitespace-pre-wrap uppercase">{order.address?.details}</p>
                                            </div>
                                        </div>
                                        <div>
                                            <h4 className="font-display font-black text-[10px] uppercase tracking-[0.2em] text-muted mb-6 flex items-center gap-3">
                                                <CreditCard size={14} className="text-primary" /> Settlement_Info
                                            </h4>
                                            <div className="flex items-center gap-4 bg-surface rounded-2xl p-4 border border-white/5">
                                                <div className="w-12 h-7 bg-primary/20 rounded-md flex items-center justify-center font-black text-[9px] italic text-primary flex-shrink-0 border border-primary/20">
                                                    {order.payment?.method}
                                                </div>
                                                <span className="text-xs font-mono font-black tracking-widest text-text">**** {order.payment?.last4}</span>
                                            </div>
                                            <p className="text-[8px] text-muted mt-4 italic font-mono uppercase tracking-widest opacity-50">Authorized via Loot_Shield Security_Layer</p>
                                        </div>
                                    </div>

                                    {/* Center & Right: Itemized List */}
                                    <div className="lg:col-span-2 p-8">
                                        <h4 className="font-display font-black text-[10px] uppercase tracking-[0.2em] text-muted mb-8">Asset_Manifest</h4>
                                        <div className="space-y-6">
                                            {order.items.map((item, idx) => (
                                                <div key={`${order.id}-item-${idx}`} className="flex items-center justify-between group">
                                                    <div className="flex items-center gap-6">
                                                        <div className="relative group/img">
                                                            <div className="absolute inset-0 bg-primary/20 blur-xl opacity-0 group-hover/img:opacity-100 transition-opacity"></div>
                                                            <img 
                                                                alt={item.name} 
                                                                className="w-16 h-16 rounded-xl object-cover border border-white/10 group-hover:border-primary/50 transition-all relative z-10" 
                                                                src={item.image.startsWith('/') ? item.image : item.image.replace('/src/assets/', '/')} 
                                                            />
                                                            <div className="absolute -top-3 -right-3 bg-primary text-bg font-mono text-[10px] w-6 h-6 flex items-center justify-center rounded-lg font-black z-20 shadow-glow-cyan">
                                                                {item.quantity.toString().padStart(2, '0')}
                                                            </div>
                                                        </div>
                                                        <div>
                                                            <p className="font-display font-black text-xs md:text-sm text-text uppercase tracking-tight group-hover:text-primary transition-colors">{item.name}</p>
                                                            <p className="text-[9px] font-mono text-muted uppercase mt-1 tracking-widest">{item.variant}</p>
                                                        </div>
                                                    </div>
                                                    <div className="text-right">
                                                        <p className="font-mono text-sm text-text font-black tracking-tighter">{formatPrice(item.price)}</p>
                                                        <p className="text-[9px] font-mono text-muted uppercase">Unit Price</p>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>

                                        {order.tracking && (
                                            <div className="mt-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-6">
                                                <div className="flex items-center gap-4 w-full sm:w-auto">
                                                    <div className="bg-surface/60 px-6 py-3 rounded-xl border border-white/5 flex flex-col gap-1">
                                                        <p className="text-[8px] font-mono font-black text-muted uppercase tracking-[0.2em]">WAYBILL_ID</p>
                                                        <p className="font-mono text-primary text-xs font-black tracking-wider">{order.tracking}</p>
                                                    </div>
                                                    <button className="text-primary hover:text-white text-[10px] font-display font-black flex items-center gap-2 transition-all uppercase tracking-[0.1em] group">
                                                        TRACK_LIVE <ExternalLink size={14} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                                                    </button>
                                                </div>
                                                <div className="w-full sm:w-auto text-left sm:text-right">
                                                    <p className="text-[9px] font-display font-black text-muted uppercase tracking-widest mb-1">Logistics_Total</p>
                                                    <p className="font-mono text-white text-sm font-black tracking-tighter">₱0.00 <span className="text-primary text-[10px] ml-2 tracking-widest">[PRO_TIRE_ACTIVE]</span></p>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>

            {/* Dashboard Stats Panel */}
            <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="bg-surface/30 backdrop-blur-xl p-8 rounded-2xl border border-white/5 group hover:border-primary/20 transition-all duration-500">
                    <div className="text-[9px] font-display font-black text-muted uppercase tracking-[0.3em] mb-6 flex justify-between">
                        Vault_Value
                        <TrendingUp size={14} className="text-primary" />
                    </div>
                    <div className="flex items-baseline gap-3">
                        <p className="text-3xl font-mono text-primary font-black tracking-tighter">₱42,750.50</p>
                        <span className="text-[10px] text-primary-dim font-black font-mono tracking-widest">+12.4%</span>
                    </div>
                </div>
                <div className="bg-surface/30 backdrop-blur-xl p-8 rounded-2xl border border-white/5 group hover:border-white/20 transition-all duration-500">
                    <div className="text-[9px] font-display font-black text-muted uppercase tracking-[0.3em] mb-6 flex justify-between">
                        Assets_Secured
                        <Package2 size={14} className="text-muted group-hover:text-white transition-colors" />
                    </div>
                    <div className="flex items-baseline gap-3">
                        <p className="text-3xl font-mono text-text font-black tracking-tighter">14</p>
                        <span className="text-[9px] text-muted font-black font-display uppercase tracking-widest">Global_Inventory</span>
                    </div>
                </div>
                <div className="bg-surface/30 backdrop-blur-xl p-8 rounded-2xl border border-white/5 group hover:border-accent/20 transition-all duration-500">
                    <div className="text-[9px] font-display font-black text-muted uppercase tracking-[0.3em] mb-6 flex justify-between">
                        Member_Tier
                        <Star size={14} className="text-accent fill-accent" />
                    </div>
                    <div className="flex items-baseline gap-4">
                        <p className="text-3xl font-display font-black text-accent italic tracking-tighter">LEGENDARY</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

function TrendingUp(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
      <polyline points="16 7 22 7 22 13" />
    </svg>
  );
}
