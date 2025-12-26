import { create } from 'zustand';

interface WishlistStore {
  items: string[]; // Array of product IDs
  loading: boolean;
  error: string | null;
  fetchWishlist: () => Promise<void>;
  addItem: (productId: string) => Promise<void>;
  removeItem: (productId: string) => Promise<void>;
  isInWishlist: (productId: string) => boolean;
  clearWishlist: () => Promise<void>;
}

export const useWishlistDBStore = create<WishlistStore>((set, get) => ({
  items: [],
  loading: false,
  error: null,
  
  fetchWishlist: async () => {
    set({ loading: true, error: null });
    try {
      const response = await fetch('/api/wishlist');
      if (!response.ok) {
        throw new Error('Failed to fetch wishlist');
      }
      const wishlistItems = await response.json();
      const productIds = wishlistItems.map((item: any) => item.productId);
      set({ items: productIds, loading: false });
    } catch (error) {
      set({ error: error instanceof Error ? error.message : 'Unknown error', loading: false });
    }
  },
  
  addItem: async (productId: string) => {
    try {
      const response = await fetch('/api/wishlist', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ productId }),
      });
      
      if (!response.ok) {
        throw new Error('Failed to add to wishlist');
      }
      
      set(state => {
        if (state.items.includes(productId)) return state;
        return { items: [...state.items, productId] };
      });
    } catch (error) {
      set({ error: error instanceof Error ? error.message : 'Unknown error' });
    }
  },
  
  removeItem: async (productId: string) => {
    try {
      const response = await fetch(`/api/wishlist?productId=${productId}`, {
        method: 'DELETE',
      });
      
      if (!response.ok) {
        throw new Error('Failed to remove from wishlist');
      }
      
      set(state => ({
        items: state.items.filter(id => id !== productId)
      }));
    } catch (error) {
      set({ error: error instanceof Error ? error.message : 'Unknown error' });
    }
  },
  
  isInWishlist: (productId: string) => {
    const { items } = get();
    return items.includes(productId);
  },
  
  clearWishlist: async () => {
    try {
      // For now, just clear the local state
      // In a real implementation, you'd want a bulk delete endpoint
      set({ items: [] });
    } catch (error) {
      set({ error: error instanceof Error ? error.message : 'Unknown error' });
    }
  },
}));