import { create } from 'zustand';

interface Product {
  id: string;
  name: string;
  category: 'livre' | 'papeterie' | 'carnet' | 'stylo';
  price: number;
  description: string;
  image: string;
  rating: number;
  stock: number;
  featured?: boolean;
  author?: string;
  publisher?: string;
  pages?: number;
  isbn?: string;
  createdAt?: string;
  updatedAt?: string;
}

interface ProductsStore {
  products: Product[];
  loading: boolean;
  error: string | null;
  fetchProducts: () => Promise<void>;
  addProduct: (product: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>) => Promise<void>;
  updateProduct: (id: string, product: Partial<Product>) => Promise<void>;
  deleteProduct: (id: string) => Promise<void>;
  toggleFeatured: (id: string) => Promise<void>;
  getProductsByCategory: (category: string) => Product[];
  searchProducts: (query: string) => Product[];
  getFeaturedProducts: () => Product[];
  getProductById: (id: string) => Product | undefined;
}

export const useProductsStore = create<ProductsStore>((set, get) => ({
  products: [],
  loading: false,
  error: null,

  fetchProducts: async () => {
    set({ loading: true, error: null });
    try {
      const response = await fetch('/api/products');
      if (!response.ok) {
        throw new Error('Failed to fetch products');
      }
      const products = await response.json();
      set({ products, loading: false });
    } catch (error) {
      set({ error: error instanceof Error ? error.message : 'Unknown error', loading: false });
    }
  },

  addProduct: async (productData) => {
    try {
      const response = await fetch('/api/products', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(productData),
      });
      
      if (!response.ok) {
        throw new Error('Failed to add product');
      }
      
      const newProduct = await response.json();
      set(state => ({
        products: [newProduct, ...state.products]
      }));
    } catch (error) {
      set({ error: error instanceof Error ? error.message : 'Unknown error' });
    }
  },

  updateProduct: async (id, productData) => {
    try {
      const response = await fetch(`/api/products/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(productData),
      });
      
      if (!response.ok) {
        throw new Error('Failed to update product');
      }
      
      const updatedProduct = await response.json();
      set(state => ({
        products: state.products.map(p => p.id === id ? updatedProduct : p)
      }));
    } catch (error) {
      set({ error: error instanceof Error ? error.message : 'Unknown error' });
    }
  },

  deleteProduct: async (id) => {
    try {
      const response = await fetch(`/api/products/${id}`, {
        method: 'DELETE',
      });
      
      if (!response.ok) {
        throw new Error('Failed to delete product');
      }
      
      set(state => ({
        products: state.products.filter(p => p.id !== id)
      }));
    } catch (error) {
      set({ error: error instanceof Error ? error.message : 'Unknown error' });
    }
  },

  toggleFeatured: async (id) => {
    const state = get();
    const product = state.products.find(p => p.id === id);
    if (!product) return;
    
    await get().updateProduct(id, { featured: !product.featured });
  },

  getProductsByCategory: (category) => {
    const { products } = get();
    if (category === 'all') return products;
    return products.filter(product => product.category === category);
  },

  searchProducts: (query) => {
    const { products } = get();
    const lowercaseQuery = query.toLowerCase();
    return products.filter(product => 
      product.name.toLowerCase().includes(lowercaseQuery) ||
      product.description.toLowerCase().includes(lowercaseQuery) ||
      product.category.toLowerCase().includes(lowercaseQuery) ||
      (product.author && product.author.toLowerCase().includes(lowercaseQuery))
    );
  },

  getFeaturedProducts: () => {
    const { products } = get();
    return products.filter(product => product.featured);
  },

  getProductById: (id) => {
    const { products } = get();
    return products.find(product => product.id === id);
  },
}));