import { create } from 'zustand';

interface Order {
  id: string;
  customerName: string;
  phone: string;
  address: string;
  city: string;
  items: any[];
  total: number;
  status: 'pending' | 'confirmed' | 'delivered';
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

interface OrdersStore {
  orders: Order[];
  loading: boolean;
  error: string | null;
  fetchOrders: () => Promise<void>;
  addOrder: (order: Omit<Order, 'id' | 'createdAt' | 'updatedAt'>) => Promise<Order>;
  getOrderById: (id: string) => Order | undefined;
}

export const useOrdersStore = create<OrdersStore>((set, get) => ({
  orders: [],
  loading: false,
  error: null,
  
  fetchOrders: async () => {
    set({ loading: true, error: null });
    try {
      const response = await fetch('/api/orders');
      if (!response.ok) {
        throw new Error('Failed to fetch orders');
      }
      const orders = await response.json();
      set({ orders, loading: false });
    } catch (error) {
      set({ error: error instanceof Error ? error.message : 'Unknown error', loading: false });
    }
  },
  
  addOrder: async (orderData) => {
    try {
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(orderData),
      });
      
      if (!response.ok) {
        throw new Error('Failed to create order');
      }
      
      const order = await response.json();
      set(state => ({
        orders: [order, ...state.orders]
      }));
      
      return order;
    } catch (error) {
      set({ error: error instanceof Error ? error.message : 'Unknown error' });
      throw error;
    }
  },
  
  getOrderById: (id: string) => {
    const { orders } = get();
    return orders.find(order => order.id === id);
  },
}));