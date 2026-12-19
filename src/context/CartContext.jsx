import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { BRAND } from '../data/moyumee';

const CartContext = createContext(null);
const CART_STORAGE_KEY = 'moyumee_cart_v1';
const TABLE_STORAGE_KEY = 'moyumee_table_v1';
const TOKEN_STORAGE_KEY = 'moyumee_token_v1';
const NAME_STORAGE_KEY = 'moyumee_customer_name_v1';

// Strictly sanitize ?table= param so bad/malicious URLs can't inject junk
export function sanitizeTableParam(raw) {
  if (!raw || typeof raw !== 'string') return '';
  const cleaned = raw
    .trim()
    .replace(/[^a-zA-Z0-9 -]/g, '')
    .replace(/\s+/g, ' ')
    .slice(0, 12)
    .toUpperCase();
  return cleaned;
}

function generateOrderToken() {
  const letters = 'ABCDEFGHJKLMNPQRSTUVWXYZ'; // omit O/I to avoid confusion when calling out
  const num = Math.floor(10 + Math.random() * 89);
  const letter = letters[Math.floor(Math.random() * letters.length)];
  return `M${num}${letter}`;
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try {
      const raw = localStorage.getItem(CART_STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  const [tableNo, setTableNoState] = useState(() => {
    try {
      return sessionStorage.getItem(TABLE_STORAGE_KEY) || '';
    } catch {
      return '';
    }
  });

  const [orderToken, setOrderToken] = useState(() => {
    try {
      const saved = sessionStorage.getItem(TOKEN_STORAGE_KEY);
      if (saved) return saved;
      const fresh = generateOrderToken();
      sessionStorage.setItem(TOKEN_STORAGE_KEY, fresh);
      return fresh;
    } catch {
      return generateOrderToken();
    }
  });

  const [customerName, setCustomerNameState] = useState(() => {
    try {
      return localStorage.getItem(NAME_STORAGE_KEY) || '';
    } catch {
      return '';
    }
  });

  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // ignore storage errors
    }
  }, [items]);

  const setTableNo = useCallback((raw) => {
    const clean = sanitizeTableParam(raw);
    setTableNoState(clean);
    try {
      if (clean) sessionStorage.setItem(TABLE_STORAGE_KEY, clean);
      else sessionStorage.removeItem(TABLE_STORAGE_KEY);
    } catch {
      // ignore storage errors
    }
  }, []);

  const setCustomerName = useCallback((val) => {
    const trimmed = String(val || '').slice(0, 30);
    setCustomerNameState(trimmed);
    try {
      localStorage.setItem(NAME_STORAGE_KEY, trimmed);
    } catch {
      // ignore storage errors
    }
  }, []);

  const rotateToken = useCallback(() => {
    const fresh = generateOrderToken();
    setOrderToken(fresh);
    try {
      sessionStorage.setItem(TOKEN_STORAGE_KEY, fresh);
    } catch {
      // ignore storage errors
    }
    return fresh;
  }, []);

  const addItem = useCallback(({ id, name, variant, price, image, type }) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.id === id);
      if (existing) {
        return prev.map((i) => (i.id === id ? { ...i, qty: i.qty + 1 } : i));
      }
      return [...prev, { id, name, variant, price, image, type, qty: 1 }];
    });
  }, []);

  const decrementItem = useCallback((id) => {
    setItems((prev) =>
      prev
        .map((i) => (i.id === id ? { ...i, qty: i.qty - 1 } : i))
        .filter((i) => i.qty > 0)
    );
  }, []);

  const removeItem = useCallback((id) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const startNewOrder = useCallback(() => {
    setItems([]);
    rotateToken();
  }, [rotateToken]);

  const getQty = useCallback(
    (id) => items.find((i) => i.id === id)?.qty || 0,
    [items]
  );

  const totalCount = useMemo(
    () => items.reduce((sum, i) => sum + i.qty, 0),
    [items]
  );

  const totalPrice = useMemo(
    () => items.reduce((sum, i) => sum + i.price * i.qty, 0),
    [items]
  );

  const buildOrderText = useCallback(
    ({ name = customerName, orderMode = tableNo ? 'Dine-in' : 'Takeaway', note = '' } = {}) => {
      const cleanName = name.trim();
      const lines = [
        `*${BRAND.name} Order — #${orderToken}*`,
        `Name: *${cleanName}*`,
        `Type: ${orderMode}${orderMode === 'Dine-in' && tableNo ? ` (Table ${tableNo})` : ''}`,
        '',
        ...items.map(
          (i, idx) =>
            `${idx + 1}. ${i.name}${i.variant ? ` (${i.variant})` : ''} x ${i.qty} = ₹${
              i.price * i.qty
            }`
        ),
        '',
        `*Total: ₹${totalPrice}*`,
      ];
      if (note.trim()) lines.push(`Note: ${note.trim()}`);
      lines.push(
        '',
        `_(Pay at counter / UPI to confirm & start steaming)_`,
        `Store: ${BRAND.addressShort}`
      );
      return lines.join('\n');
    },
    [customerName, items, orderToken, tableNo, totalPrice]
  );

  const buildWhatsAppUrl = useCallback(
    (opts = {}) =>
      `https://wa.me/91${BRAND.whatsappRaw}?text=${encodeURIComponent(
        buildOrderText(opts)
      )}`,
    [buildOrderText]
  );

  const value = {
    items,
    tableNo,
    setTableNo,
    orderToken,
    rotateToken,
    customerName,
    setCustomerName,
    drawerOpen,
    setDrawerOpen,
    addItem,
    decrementItem,
    removeItem,
    clearCart,
    startNewOrder,
    getQty,
    totalCount,
    totalPrice,
    buildOrderText,
    buildWhatsAppUrl,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
