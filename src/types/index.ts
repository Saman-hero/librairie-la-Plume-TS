export interface Product {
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
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Order {
  id: string;
  customerName: string;
  phone: string;
  address: string;
  city: string;
  items: CartItem[];
  total: number;
  date: Date;
  status: 'pending' | 'confirmed' | 'delivered';
}

export interface WishlistItem {
  productId: string;
  dateAdded: Date;
}

export type Category = 'all' | 'livre' | 'papeterie' | 'carnet' | 'stylo';