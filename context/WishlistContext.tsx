import React, { createContext, useContext, useState, useEffect } from 'react';
import type { Product } from '../repositories/productRepository';
import toast from 'react-hot-toast';
import { useAuth } from './AuthContext';

interface WishlistContextType {
    wishlistItems: Product[];
    addToWishlist: (product: Product) => void;
    removeFromWishlist: (productId: string) => void;
    toggleWishlist: (product: Product) => void;
    isInWishlist: (productId: string) => boolean;
}

const WishlistContext = createContext<WishlistContextType | undefined>(undefined);

export const WishlistProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [wishlistItems, setWishlistItems] = useState<Product[]>([]);
    const { isAuthenticated } = useAuth();

    // Load from localStorage only if authenticated
    useEffect(() => {
        if (!isAuthenticated) {
            setWishlistItems([]);
            localStorage.removeItem('otakubox_wishlist');
            return;
        }

        const saved = localStorage.getItem('otakubox_wishlist');
        if (saved) {
            try {
                setWishlistItems(JSON.parse(saved));
            } catch {}
        }
    }, [isAuthenticated]);

    // Persist only if authenticated
    useEffect(() => {
        if (isAuthenticated && wishlistItems.length > 0) {
            localStorage.setItem('otakubox_wishlist', JSON.stringify(wishlistItems));
        } else if (isAuthenticated && wishlistItems.length === 0) {
            localStorage.removeItem('otakubox_wishlist');
        }
    }, [wishlistItems, isAuthenticated]);

    const addToWishlist = (product: Product) => {
        if (!isAuthenticated) return;
        const exists = wishlistItems.find(item => item.id === product.id);
        if (!exists) {
            setWishlistItems(prev => [...prev, product]);
            toast.success(`Registered ${product.name} to Wishlist Database`);
        }
    };

    const removeFromWishlist = (productId: string) => {
        setWishlistItems(prev => prev.filter(item => item.id !== productId));
    };

    const toggleWishlist = (product: Product) => {
        if (!isAuthenticated) return;
        const exists = wishlistItems.find(item => item.id === product.id);
        if (exists) {
            toast("Removed from Wishlist", { icon: '🗑️' });
            setWishlistItems(prev => prev.filter(item => item.id !== product.id));
        } else {
            toast.custom((t) => (
                <div className={`${t.visible ? 'animate-enter' : 'animate-leave'} max-w-sm w-full bg-bg shadow-xl rounded-xl pointer-events-auto flex ring-1 ring-white/10 border border-primary/20 backdrop-blur-md overflow-hidden`}>
                    <div className="flex-1 w-0 p-3 flex items-center">
                        <div className="flex-shrink-0">
                            <img className="h-12 w-12 rounded-lg object-contain bg-surface-low border border-white/5" src={product.imageUrl} alt={product.name} />
                        </div>
                        <div className="ml-3 flex-1 flex flex-col justify-center">
                            <p className="text-sm font-display font-medium text-white leading-tight">Successfully added <span className="text-primary font-bold">{product.name.split('—')[0].trim()}</span> to your wishlist!</p>
                        </div>
                    </div>
                    <div className="flex border-l border-white/10">
                        <button onClick={() => toast.dismiss(t.id)} className="w-full border border-transparent rounded-none rounded-r-xl p-3 flex items-center justify-center text-sm font-medium text-muted hover:text-white transition-colors">
                            X
                        </button>
                    </div>
                </div>
            ));
            setWishlistItems(prev => [...prev, product]);
        }
    };

    const isInWishlist = (productId: string) => {
        return wishlistItems.some(item => item.id === productId);
    };

    return (
        <WishlistContext.Provider value={{ wishlistItems, addToWishlist, removeFromWishlist, toggleWishlist, isInWishlist }}>
            {children}
        </WishlistContext.Provider>
    );
};

export const useWishlist = () => {
    const context = useContext(WishlistContext);
    if (!context) {
        throw new Error('useWishlist must be used within a WishlistProvider');
    }
    return context;
};
