import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

export type UserRole = "admin" | "customer";
export type OrderStatus = "Pending" | "Verified" | "In Production" | "Completed" | "Delivered";
export type PaymentStatus = "Pending" | "Partial" | "Paid";

export interface Profile {
  id: string;
  email: string;
  role: UserRole;
  full_name: string;
  shop_name?: string;
  phone?: string;
  address?: string;
  photo_url?: string;
  customer_id?: string;
}

export interface Order {
  id: string;
  order_id: string;
  customer_id: string;
  jewellery_type: string;
  weight: number;
  melting: number;
  size?: string;
  description?: string;
  status: OrderStatus;
  total_amount: number;
  advance: number;
  balance: number;
  payment_status: PaymentStatus;
  images: string[];
  audio_url?: string;
  created_at: string;
}

export interface InventoryItem {
  id: string;
  item: string;
  weight: number;
  melting: number;
  quantity: number;
  price: number;
  created_at: string;
}

export interface Notification {
  id: string;
  user_id: string;
  title: string;
  message: string;
  read: boolean;
  created_at: string;
}

export interface Log {
  id: string;
  action: string;
  details?: string;
  performed_by: string;
  created_at: string;
}

interface GoldSystemState {
  currentUser: Profile | null;
  users: Profile[];
  orders: Order[];
  inventory: InventoryItem[];
  notifications: Notification[];
  logs: Log[];
  
  // ACTIONS
  setCurrentUser: (user: Profile | null) => void;
  addUser: (user: Profile) => void;
  updateUser: (id: string, updates: Partial<Profile>) => void;
  
  addOrder: (order: Order) => void;
  updateOrder: (id: string, updates: Partial<Order>) => void;
  deleteOrder: (id: string) => void;
  
  addInventoryItem: (item: InventoryItem) => void;
  updateInventoryItem: (id: string, updates: Partial<InventoryItem>) => void;
  deleteInventoryItem: (id: string) => void;
  
  addNotification: (notification: Notification) => void;
  markNotificationRead: (id: string) => void;
  
  addLog: (log: Log) => void;
  
  // SEED INITIAL MOCK DATA
  seedInitialData: () => void;
}

// Generate customer ID like JOHN1234
export function generateCustomerId(name: string): string {
  const letters = (name || "CUST").replace(/[^a-zA-Z]/g, "").substring(0, 4).toUpperCase().padEnd(4, "X");
  const digits = Math.floor(1000 + Math.random() * 9000).toString();
  return `${letters}${digits}`;
}

export function generateOrderId(): string {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

export const useStore = create<GoldSystemState>()(
  persist(
    (set, get) => ({
      currentUser: null,
      users: [],
      orders: [],
      inventory: [],
      notifications: [],
      logs: [],

      setCurrentUser: (user) => set({ currentUser: user }),
      addUser: (user) => set((state) => ({ users: [...state.users, user] })),
      updateUser: (id, updates) => set((state) => {
        const users = state.users.map((u) => (u.id === id ? { ...u, ...updates } : u));
        const currentUser = state.currentUser?.id === id ? { ...state.currentUser, ...updates } : state.currentUser;
        return { users, currentUser };
      }),

      addOrder: (order) => set((state) => ({ orders: [order, ...state.orders] })),
      updateOrder: (id, updates) => set((state) => ({
        orders: state.orders.map((o) => (o.id === id ? { ...o, ...updates } : o)),
      })),
      deleteOrder: (id) => set((state) => ({
        orders: state.orders.filter((o) => o.id !== id),
      })),

      addInventoryItem: (item) => set((state) => ({ inventory: [item, ...state.inventory] })),
      updateInventoryItem: (id, updates) => set((state) => ({
        inventory: state.inventory.map((i) => (i.id === id ? { ...i, ...updates } : i)),
      })),
      deleteInventoryItem: (id) => set((state) => ({
        inventory: state.inventory.filter((i) => i.id !== id),
      })),

      addNotification: (notification) => set((state) => ({
        notifications: [notification, ...state.notifications],
      })),
      markNotificationRead: (id) => set((state) => ({
        notifications: state.notifications.map((n) => (n.id === id ? { ...n, read: true } : n)),
      })),

      addLog: (log) => set((state) => ({ logs: [log, ...state.logs] })),

      seedInitialData: () => {
        const currentUsers = get().users;
        if (currentUsers.length > 0) return;

        const defaultAdmin: Profile = {
          id: "admin-id-1",
          email: "admin@gold.com",
          role: "admin",
          full_name: "Lead Admin",
          customer_id: "ADMN1000",
        };

        const defaultCustomer: Profile = {
          id: "customer-id-1",
          email: "client@gold.com",
          role: "customer",
          full_name: "Amit Patel",
          shop_name: "Patel Jewellers",
          phone: "+919876543210",
          address: "42, Gold Street, Mumbai",
          customer_id: "AMIT4321",
        };

        const firstOrder: Order = {
          id: "order-id-1",
          order_id: "874512",
          customer_id: defaultCustomer.id,
          jewellery_type: "Bridal Necklace",
          weight: 45.5,
          melting: 92.5,
          size: "16 inches",
          description: "Premium handcrafted yellow gold necklace with matching earrings.",
          status: "Pending",
          total_amount: 320000,
          advance: 50000,
          balance: 270000,
          payment_status: "Partial",
          images: [],
          created_at: new Date(Date.now() - 3600000).toISOString(),
        };

        const secondOrder: Order = {
          id: "order-id-2",
          order_id: "234981",
          customer_id: defaultCustomer.id,
          jewellery_type: "Engagement Ring",
          weight: 6.8,
          melting: 91.6,
          size: "6.5",
          description: "Solitaire mounting with gold band.",
          status: "In Production",
          total_amount: 55000,
          advance: 55000,
          balance: 0,
          payment_status: "Paid",
          images: [],
          created_at: new Date(Date.now() - 172800000).toISOString(),
        };

        const defaultInventory: InventoryItem[] = [
          {
            id: "inv-1",
            item: "Gold Ingot (24K)",
            weight: 500,
            melting: 99.9,
            quantity: 5,
            price: 6400,
            created_at: new Date().toISOString(),
          },
          {
            id: "inv-2",
            item: "Gold Chain 22K (Standard)",
            weight: 24,
            melting: 91.6,
            quantity: 12,
            price: 5850,
            created_at: new Date().toISOString(),
          },
        ];

        set({
          users: [defaultAdmin, defaultCustomer],
          orders: [firstOrder, secondOrder],
          inventory: defaultInventory,
          notifications: [
            {
              id: "notif-1",
              user_id: defaultCustomer.id,
              title: "Order update",
              message: "Your Engagement Ring order is now In Production.",
              read: false,
              created_at: new Date().toISOString(),
            },
          ],
          logs: [
            {
              id: "log-1",
              action: "System Initialized",
              details: "Default initial inventory & orders set up successfully.",
              performed_by: defaultAdmin.id,
              created_at: new Date().toISOString(),
            },
          ],
        });
      },
    }),
    {
      name: "gold-management-storage",
      storage: createJSONStorage(() => (typeof window !== "undefined" ? window.localStorage : {
        getItem: () => null,
        setItem: () => {},
        removeItem: () => {}
      })),
    }
  )
);

