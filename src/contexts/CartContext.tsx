import { createContext, ReactNode, useContext, useEffect, useMemo, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

const CART_STORAGE_NAMESPACE = "uzhavan-thozhi-cart-v1";
const buildStorageKey = (userId: string | null) => `${CART_STORAGE_NAMESPACE}__${userId ?? "guest"}`;

export type CartItem = {
  id: string;
  productId: string;
  productName: string;
  variantId?: string;
  variantName?: string;
  unit: string;
  unitPrice: number;
  minQuantity: number;
  quantityStep: number;
  quantity: number;
  image?: string;
};

export type AddCartItemInput = Omit<CartItem, "id">;

type CartContextValue = {
  items: CartItem[];
  addItem: (item: AddCartItemInput) => void;
  updateQuantity: (id: string, quantity: number) => void;
  removeItem: (id: string) => void;
  clearCart: () => void;
  totalPrice: number;
  itemCount: number;
};

const CartContext = createContext<CartContextValue | undefined>(undefined);

const buildCartItemId = (input: AddCartItemInput) => `${input.productId}__${input.variantId ?? "base"}`;

const loadStoredItems = (storageKey: string) => {
  if (typeof window === "undefined") return [] as CartItem[];
  try {
    const storedValue = window.localStorage.getItem(storageKey);
    if (!storedValue) return [];
    const parsed = JSON.parse(storedValue) as CartItem[];
    if (!Array.isArray(parsed)) return [];
    return parsed;
  } catch {
    return [];
  }
};

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const initialKey = buildStorageKey(null);
  const [storageKey, setStorageKey] = useState(initialKey);
  const [loadedKey, setLoadedKey] = useState(initialKey);
  const [items, setItems] = useState<CartItem[]>(() => loadStoredItems(initialKey));

  useEffect(() => {
    let isMounted = true;

    const syncUser = async () => {
      const {
        data: { session },
      } = await supabase.auth.getSession();
      if (!isMounted) return;
      setStorageKey(buildStorageKey(session?.user?.id ?? null));
    };

    syncUser();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setStorageKey(buildStorageKey(session?.user?.id ?? null));
    });

    return () => {
      isMounted = false;
      subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    if (loadedKey === storageKey) return;
    setItems(loadStoredItems(storageKey));
    setLoadedKey(storageKey);
  }, [loadedKey, storageKey]);

  useEffect(() => {
    if (loadedKey !== storageKey) return;
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(items));
    } catch {
      // Ignore storage write errors (e.g., private mode)
    }
  }, [items, storageKey, loadedKey]);

  const addItem = (input: AddCartItemInput) => {
    const normalizedQuantity = Number.isFinite(input.quantity) ? input.quantity : input.minQuantity;
    const itemId = buildCartItemId(input);
    setItems((prev) => {
      const existing = prev.find((cartItem) => cartItem.id === itemId);
      if (existing) {
        return prev.map((cartItem) =>
          cartItem.id === itemId
            ? {
                ...cartItem,
                quantity: Math.max(cartItem.quantity + normalizedQuantity, cartItem.minQuantity),
              }
            : cartItem,
        );
      }
      return [
        ...prev,
        {
          ...input,
          id: itemId,
          quantity: Math.max(normalizedQuantity, input.minQuantity),
        },
      ];
    });
  };

  const updateQuantity = (id: string, quantity: number) => {
    setItems((prev) => {
      const normalized = Number.isFinite(quantity) ? quantity : 0;
      if (normalized <= 0) {
        return prev.filter((item) => item.id !== id);
      }
      return prev.map((item) =>
        item.id === id ? { ...item, quantity: Math.max(normalized, item.minQuantity) } : item,
      );
    });
  };

  const removeItem = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const clearCart = () => setItems([]);

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
      totalPrice: items.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0),
      itemCount: items.length,
    }),
    [items],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
};
