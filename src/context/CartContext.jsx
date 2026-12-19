import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { BRAND } from '../data/moyumee';
import {
  MAX_CART_ITEMS,
  MAX_QTY_PER_ITEM,
  ORDER_COOLDOWN_MS,
  sanitizeTableParam,
  sanitizeText,
  validateCartItem,
  verifyTableSignature,
} from '../utils/security';

const CartContext = createContext(null);
const CART_STORAGE_KEY = 'moyumee_cart_v1';
const TABLE_STORAGE_KEY = 'moyumee_table_v1';
const TOKEN_STORAGE_KEY = 'moyumee_token_v1';
const NAME_STORAGE_KEY = 'moyumee_customer_name_v1';
const LAST_ORDER_KEY = 'moyumee_last_order_v1';

function generateOrderToken() {
  const letters = 'ABCDEFGHJKLMNPQRSTUVWXYZ'; // omit O/I for clear voice callout
  const num = Math.floor(10 + Math.random() * 89);
  const letter = letters[Math.floor(Math.random() * letters.length)];
  return `M${num}${letter}`;
}

function loadValidatedCart() {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .map(validateCartItem)
      .filter(Boolean)
      .slice(0, MAX_CART_ITEMS);
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(loadValidatedCart);

  const [tableNo, setTableNoState] = useState(() => {
    try {
      return sanitizeTableParam(sessionStorage.getItem(TABLE_STORAGE_KEY) || '');
    } catch {
      return '';
    }
  });

  const [tableTamperWarning, setTableTamperWarning] = useState(false);

  const [orderToken, setOrderToken] = useState(() => {
    try {
      const saved = sessionStorage.getItem(TOKEN_STORAGE_KEY);
      if (saved && /^M\d{2}[A-Z]$/.test(saved)) return saved;
      const fresh = generateOrderToken();
      sessionStorage.setItem(TOKEN_STORAGE_KEY, fresh);
      return fresh;
    } catch {
      return generateOrderToken();
    }
  });

  const [customerName, setCustomerNameState] = useState(() => {
    try {
      return sanitizeText(localStorage.getItem(NAME_STORAGE_KEY) || '', 30);
    } catch {
      return '';
    }
  });

  const [lastOrder, setLastOrder] = useState(() => {
    try {
      const raw = sessionStorage.getItem(LAST_ORDER_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });

  const [cooldownUntil, setCooldownUntil] = useState(0);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // ignore storage errors
    }
  }, [items]);

  // Verify signed Table QR URL param; rejects forged/manually edited table numbers
  const applySignedTableFromUrl = useCallback((rawTable, rawSig) => {
    const clean = sanitizeTableParam(rawTable);
    if (!clean) return;
    if (verifyTableSignature(clean, rawSig)) {
      setTableNoState(clean);
      setTableTamperWarning(false);
      try {
        sessionStorage.setItem(TABLE_STORAGE_KEY, clean);
      } catch {
        // ignore
      }
    } else {
      // Tampered or unsigned table URL — drop table binding & warn calmly
      setTableNoState('');
      setTableTamperWarning(true);
      try {
        sessionStorage.removeItem(TABLE_STORAGE_KEY);
      } catch {
        // ignore
      }
    }
  }, []);

  const clearTableNo = useCallback(() => {
    setTableNoState('');
    setTableTamperWarning(false);
    try {
      sessionStorage.removeItem(TABLE_STORAGE_KEY);
    } catch {
      // ignore
    }
  }, []);

  const setCustomerName = useCallback((val) => {
    const safe = String(val || '').replace(/[\u0000-\u001F\u007F]/g, '').slice(0, 30);
    setCustomerNameState(safe);
    try {
      localStorage.setItem(NAME_STORAGE_KEY, safe);
    } catch {
      // ignore
    }
  }, []);

  const rotateToken = useCallback(() => {
    const fresh = generateOrderToken();
    setOrderToken(fresh);
    try {
      sessionStorage.setItem(TOKEN_STORAGE_KEY, fresh);
    } catch {
      // ignore
    }
    return fresh;
  }, []);

  const addItem = useCallback((candidate) => {
    const validated = validateCartItem({ ...candidate, qty: 1 });
    if (!validated) return;
    setItems((prev) => {
      const existing = prev.find((i) => i.id === validated.id);
      if (existing) {
        if (existing.qty >= MAX_QTY_PER_ITEM) return prev;
        return prev.map((i) =>
          i.id === validated.id ? { ...i, qty: i.qty + 1 } : i
        );
      }
      if (prev.length >= MAX_CART_ITEMS) return prev;
      return [...prev, validated];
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

  const dismissLastOrder = useCallback(() => {
    setLastOrder(null);
    try {
      sessionStorage.removeItem(LAST_ORDER_KEY);
    } catch {
      // ignore
    }
  }, []);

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
    ({
      name = customerName,
      orderMode = tableNo ? 'Dine-in' : 'Takeaway',
      note = '',
      token = orderToken,
      orderItems = items,
      total = totalPrice,
      previousToken = '',
    } = {}) => {
      const cleanName = sanitizeText(name, 30);
      const cleanNote = sanitizeText(note, 80);
      const lines = [
        `*${BRAND.name} Order — #${token}*`,
        `Name: *${cleanName}*`,
        `Type: ${orderMode}${orderMode === 'Dine-in' && tableNo ? ` (Table ${tableNo})` : ''}`,
      ];
      if (previousToken) {
        lines.push(`_(Add-on after order #${previousToken})_`);
      }
      lines.push(
        '',
        ...orderItems.map(
          (i, idx) =>
            `${idx + 1}. ${i.name}${i.variant ? ` (${i.variant})` : ''} x ${i.qty} = ₹${
              i.price * i.qty
            }`
        ),
        '',
        `*Total: ₹${total}*`
      );
      if (cleanNote) lines.push(`Note: ${cleanNote}`);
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

  // Snapshots receipt for safe re-open/copy, IMMEDIATELY clears active bag cache & rotates token!
  const markOrderSent = useCallback(
    ({ name, orderMode, note }) => {
      const snapshotText = buildOrderText({
        name,
        orderMode,
        note,
        token: orderToken,
        orderItems: items,
        total: totalPrice,
        previousToken: lastOrder?.token || '',
      });
      const snapshot = {
        token: orderToken,
        name: sanitizeText(name, 30),
        orderMode,
        tableNo: orderMode === 'Dine-in' ? tableNo : '',
        total: totalPrice,
        itemCount: totalCount,
        text: snapshotText,
        waUrl: `https://wa.me/91${BRAND.whatsappRaw}?text=${encodeURIComponent(
          snapshotText
        )}`,
        sentAt: Date.now(),
      };

      setLastOrder(snapshot);
      try {
        sessionStorage.setItem(LAST_ORDER_KEY, JSON.stringify(snapshot));
        localStorage.removeItem(CART_STORAGE_KEY); // immediately wipe active bag cache!
      } catch {
        // ignore
      }
      setItems([]);
      setCooldownUntil(Date.now() + ORDER_COOLDOWN_MS);
      rotateToken(); // fresh token ready for any add-on order
      return snapshot;
    },
    [
      buildOrderText,
      items,
      lastOrder?.token,
      orderToken,
      rotateToken,
      tableNo,
      totalCount,
      totalPrice,
    ]
  );

  const value = {
    items,
    tableNo,
    tableTamperWarning,
    setTableTamperWarning,
    applySignedTableFromUrl,
    clearTableNo,
    orderToken,
    rotateToken,
    customerName,
    setCustomerName,
    lastOrder,
    dismissLastOrder,
    cooldownUntil,
    drawerOpen,
    setDrawerOpen,
    addItem,
    decrementItem,
    removeItem,
    clearCart,
    markOrderSent,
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
