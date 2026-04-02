import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import { useAuth } from "./AuthContext";

export interface CartItem {
  id: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
  size?: string;
  color?: string;
}

export interface Order {
  id: string;
  items: CartItem[];
  totalPrice: number;
  status: "confirmed" | "processing" | "shipped" | "delivered";
  placedAt: Date;
}

interface CartContextType {
  items: CartItem[];
  addItem: (item: Omit<CartItem, "quantity">) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  totalItems: number;
  totalPrice: number;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  lastOrder: Order | null;
  orders: Order[];
  placeOrder: () => void;
  clearLastOrder: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const { user } = useAuth();
  const userId = user?.id;

  const [items, setItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [lastOrder, setLastOrder] = useState<Order | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);

  // helpers to generate keys that are user-specific
  const itemsKey = () => (userId ? `cartItems_${userId}` : "cartItems");
  const ordersKey = () => (userId ? `orders_${userId}` : "orders");
  const lastKey = () => (userId ? `lastOrder_${userId}` : "lastOrder");

  // load from storage when userId changes
  useEffect(() => {
    try {
      const storedItems = localStorage.getItem(itemsKey());
      if (storedItems) setItems(JSON.parse(storedItems));
      const storedOrders = localStorage.getItem(ordersKey());
      if (storedOrders) {
        const parsed: Order[] = JSON.parse(storedOrders);
        setOrders(
          parsed.map((o) => ({ ...o, placedAt: new Date(o.placedAt) })),
        );
      }
      const storedLast = localStorage.getItem(lastKey());
      if (storedLast) {
        const o: Order = JSON.parse(storedLast);
        setLastOrder({ ...o, placedAt: new Date(o.placedAt) });
      }
    } catch {}
  }, [userId]);

  // clear state when user logs out
  useEffect(() => {
    if (!userId) {
      setItems([]);
      setOrders([]);
      setLastOrder(null);
      // optionally remove guest storage
      localStorage.removeItem("cartItems");
      localStorage.removeItem("orders");
      localStorage.removeItem("lastOrder");
    }
  }, [userId]);

  // persist whenever state or userId changes
  useEffect(() => {
    try {
      localStorage.setItem(itemsKey(), JSON.stringify(items));
    } catch {}
  }, [items, userId]);

  useEffect(() => {
    try {
      localStorage.setItem(ordersKey(), JSON.stringify(orders));
    } catch {}
  }, [orders, userId]);

  useEffect(() => {
    try {
      if (lastOrder) {
        localStorage.setItem(lastKey(), JSON.stringify(lastOrder));
      } else {
        localStorage.removeItem(lastKey());
      }
    } catch {}
  }, [lastOrder, userId]);

  const addItem = (item: Omit<CartItem, "quantity">) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.id === item.id);
      if (existing) {
        return prev.map((i) =>
          i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i,
        );
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const removeItem = (id: string) =>
    setItems((prev) => prev.filter((i) => i.id !== id));

  const updateQuantity = (id: string, quantity: number) => {
    if (quantity <= 0) return removeItem(id);
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, quantity } : i)));
  };

  const clearCart = () => setItems([]);

  const totalItems = items.reduce((sum, i) => sum + i.quantity, 0);
  const totalPrice = items.reduce((sum, i) => sum + i.price * i.quantity, 0);

  const placeOrder = () => {
    const order: Order = {
      id: `ORD-${Date.now().toString(36).toUpperCase()}`,
      items: [...items],
      totalPrice,
      status: "confirmed",
      placedAt: new Date(),
    };
    setLastOrder(order);
    setOrders((prev) => [order, ...prev]);
    setItems([]);
  };

  const clearLastOrder = () => setLastOrder(null);

  return (
    <CartContext.Provider
      value={{
        items,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        totalItems,
        totalPrice,
        isCartOpen,
        setIsCartOpen,
        lastOrder,
        orders,
        placeOrder,
        clearLastOrder,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

// helper that reads every orders_* key and aggregates orders list
export const getAllOrders = (): Order[] => {
  const all: Order[] = [];
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (key && key.startsWith("orders_")) {
      const stored = localStorage.getItem(key);
      if (stored) {
        try {
          const parsed: Order[] = JSON.parse(stored);
          parsed.forEach((o) =>
            all.push({ ...o, placedAt: new Date(o.placedAt) }),
          );
        } catch {}
      }
    }
  }
  return all;
};

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
};
