import { useState, useCallback } from 'react';

/** Optimistic UI Wishlist Hook */
export const useWishlist = () => {
  // In a real app, this might also fall back to a provider or API layer.
  // For now, we'll store it locally in state.
  const [wishlistItems, setWishlistItems] = useState<Set<string>>(new Set());

  const toggleWishlist = useCallback((productId: string) => {
    setWishlistItems(prev => {
      const next = new Set(prev);
      if (next.has(productId)) {
        next.delete(productId);
      } else {
        next.add(productId);
      }
      return next;
    });
  }, []);

  const isWishlisted = useCallback((productId: string) => {
    return wishlistItems.has(productId);
  }, [wishlistItems]);

  return { toggleWishlist, isWishlisted, wishlistItems: Array.from(wishlistItems) };
};
