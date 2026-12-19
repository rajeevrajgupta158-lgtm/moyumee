import { MENU_CATEGORIES } from '../data/moyumee';

/**
 * Lightweight table-QR integrity check & cart sanitization helpers.
 * NOTE: Because this is a static frontend without a backend secret store,
 * signed QR params block casual URL-bar tampering (e.g. changing ?table=6 to ?table=5).
 * Real payment/order verification must still happen at the counter / UPI.
 */
const QR_SIGN_SALT = 'MYM-BELAPUR-SEC15-V1';

export function sanitizeTableParam(raw) {
  if (!raw || typeof raw !== 'string') return '';
  return raw
    .trim()
    .replace(/[^a-zA-Z0-9 -]/g, '')
    .replace(/\s+/g, ' ')
    .slice(0, 12)
    .toUpperCase();
}

export function sanitizeText(raw, maxLen = 80) {
  if (!raw || typeof raw !== 'string') return '';
  return raw
    .replace(/[\u0000-\u001F\u007F]/g, '') // strip control chars
    .replace(/https?:\/\/\S+/gi, '') // block phishing links in customer notes
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLen);
}

// Fast deterministic non-crypto signature (FNV-1a double pass -> 8 hex chars)
export function signTable(tableRaw) {
  const clean = sanitizeTableParam(tableRaw);
  if (!clean) return '';
  const input = `${QR_SIGN_SALT}::${clean}::${QR_SIGN_SALT}`;
  let h1 = 0x811c9dc5;
  let h2 = 0x01000193;
  for (let i = 0; i < input.length; i += 1) {
    const ch = input.charCodeAt(i);
    h1 ^= ch;
    h1 = Math.imul(h1, 0x01000193);
    h2 ^= ch + i;
    h2 = Math.imul(h2, 0x85ebca6b);
  }
  const part1 = (h1 >>> 0).toString(16).padStart(8, '0').slice(0, 4);
  const part2 = (h2 >>> 0).toString(16).padStart(8, '0').slice(0, 4);
  return `${part1}${part2}`;
}

export function verifyTableSignature(tableRaw, sigRaw) {
  const cleanTable = sanitizeTableParam(tableRaw);
  if (!cleanTable || !sigRaw || typeof sigRaw !== 'string') return false;
  const expected = signTable(cleanTable);
  return sigRaw.trim().toLowerCase() === expected.toLowerCase();
}

export function buildSignedTableUrl(baseOrigin, tableNum) {
  const clean = sanitizeTableParam(String(tableNum));
  const sig = signTable(clean);
  return `${baseOrigin}/menu?table=${encodeURIComponent(clean)}&sig=${sig}`;
}

// Build canonical item price map directly from source menu data so
// tampered localStorage prices can NEVER alter order totals.
const CANONICAL_MENU_MAP = new Map();
for (const cat of MENU_CATEGORIES) {
  for (const item of cat.items) {
    if (cat.pricingType === 'half-full') {
      CANONICAL_MENU_MAP.set(`${cat.id}:${item.name}:Half`, {
        name: item.name,
        variant: 'Half',
        price: item.half,
        image: item.image,
        type: item.type,
      });
      CANONICAL_MENU_MAP.set(`${cat.id}:${item.name}:Full`, {
        name: item.name,
        variant: 'Full',
        price: item.full,
        image: item.image,
        type: item.type,
      });
    } else {
      const variant = item.note || (item.type === 'addon' ? 'Add-On' : 'Plate');
      const price = item.price ?? 10;
      CANONICAL_MENU_MAP.set(`${cat.id}:${item.name}:${variant}`, {
        name: item.name,
        variant,
        price,
        image: item.image,
        type: item.type,
      });
    }
  }
}

export const MAX_QTY_PER_ITEM = 20;
export const MAX_CART_ITEMS = 25;
export const ORDER_COOLDOWN_MS = 15000;

export function validateCartItem(raw) {
  if (!raw || typeof raw !== 'object' || typeof raw.id !== 'string') return null;
  const canonical = CANONICAL_MENU_MAP.get(raw.id);
  if (!canonical) return null; // drop unknown or spoofed items
  const safeQty = Math.min(
    MAX_QTY_PER_ITEM,
    Math.max(1, Math.floor(Number(raw.qty) || 1))
  );
  return {
    id: raw.id,
    name: canonical.name,
    variant: canonical.variant,
    price: canonical.price, // always trusted source price!
    image: canonical.image,
    type: canonical.type,
    qty: safeQty,
  };
}
