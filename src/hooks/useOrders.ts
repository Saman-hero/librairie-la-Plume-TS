import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Order } from '@/types';

interface OrderStore {
  orders: Order[];
  addOrder: (order: Omit<Order, 'id' | 'date'>) => void;
  getOrders: () => Order[];
  getOrderById: (id: string) => Order | undefined;
}

export const useOrderStore = create<OrderStore>()(
  persist(
    (set, get) => ({
      orders: [],
      
      addOrder: (orderData: Omit<Order, 'id' | 'date'>) => {
        const newOrder: Order = {
          ...orderData,
          id: `order-${Date.now()}`,
          date: new Date()
        };
        
        set((state) => ({
          orders: [...state.orders, newOrder]
        }));
        
        return newOrder;
      },
      
      getOrders: () => {
        return get().orders;
      },
      
      getOrderById: (id: string) => {
        return get().orders.find(order => order.id === id);
      }
    }),
    {
      name: 'order-storage'
    }
  )
);