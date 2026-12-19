import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  AlertTriangle,
  Check,
  CheckCircle2,
  Copy,
  MapPin,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { BRAND } from '../data/moyumee';
import { MAX_QTY_PER_ITEM } from '../utils/security';
import { VegBadge } from './Ornaments';

export function CartDrawer() {
  const {
    items,
    tableNo,
    tableTamperWarning,
    setTableTamperWarning,
    clearTableNo,
    orderToken,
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
    totalCount,
    totalPrice,
    buildOrderText,
    buildWhatsAppUrl,
  } = useCart();

  const [orderMode, setOrderMode] = useState(tableNo ? 'Dine-in' : 'Takeaway');
  const [note, setNote] = useState('');
  const [nameError, setNameError] = useState('');
  const [copied, setCopied] = useState(false);
  const [nowMs, setNowMs] = useState(Date.now());

  // Tick cooldown timer while active
  useEffect(() => {
    if (cooldownUntil <= Date.now()) return;
    const id = setInterval(() => setNowMs(Date.now()), 500);
    return () => clearInterval(id);
  }, [cooldownUntil]);

  // Auto-switch to Dine-in whenever a verified table QR param is active
  useEffect(() => {
    if (tableNo) setOrderMode('Dine-in');
  }, [tableNo]);

  const cooldownLeftSec = Math.max(0, Math.ceil((cooldownUntil - nowMs) / 1000));
  const cleanName = customerName.trim();
  const isNameValid = cleanName.length >= 2;
  const isBlocked = !isNameValid || cooldownLeftSec > 0;

  const orderText = buildOrderText({
    name: cleanName,
    orderMode,
    note,
    previousToken: lastOrder?.token || '',
  });
  const waUrl = buildWhatsAppUrl({
    name: cleanName,
    orderMode,
    note,
    previousToken: lastOrder?.token || '',
  });

  const handleSendClick = (e) => {
    if (cooldownLeftSec > 0) {
      e.preventDefault();
      return;
    }
    if (!isNameValid) {
      e.preventDefault();
      setNameError('Please enter your name (min 2 letters) so we can call you at pickup.');
      const input = document.getElementById('moyumee-customer-name');
      if (input) input.focus();
      return;
    }
    setNameError('');
    // Allow link navigation to WhatsApp in new tab, then wipe active bag cache & store receipt
    markOrderSent({ name: cleanName, orderMode, note });
    setNote('');
  };

  const handleCopyText = async (textToCopy) => {
    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleOrderMore = () => {
    setDrawerOpen(false);
  };

  return (
    <>
      {/* Subtle toast if URL table param was tampered with (sits cleanly below navbar on desktop & mobile) */}
      {tableTamperWarning && (
        <div className="no-print fixed top-[124px] max-sm:top-[84px] left-1/2 -translate-x-1/2 z-[70] w-[calc(100%-24px)] max-w-[500px] animate-fade-up">
          <div className="rounded-2xl bg-[#fff3e6] border border-[#ff3300]/40 shadow-lg px-4 py-3 flex items-start gap-2.5 text-[12px] text-[#7a2e00]">
            <AlertTriangle size={17} className="text-[#ff3300] shrink-0 mt-0.5" />
            <p className="flex-1 leading-snug">
              <strong>Invalid table link detected.</strong> Please scan the original QR on your
              table — order switched to counter pickup.
            </p>
            <button
              type="button"
              onClick={() => setTableTamperWarning(false)}
              aria-label="Dismiss warning"
              className="text-[#7a2e00]/70 hover:text-[#ff3300] cursor-pointer"
            >
              <X size={15} />
            </button>
          </div>
        </div>
      )}

      {/* Floating bottom Liquid Glass order bar */}
      {totalCount > 0 && !drawerOpen && (
        <div className="no-print fixed bottom-5 left-1/2 -translate-x-1/2 z-[60] w-[calc(100%-24px)] max-w-[520px] animate-fade-up">
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className="glass-btn-dark w-full px-5 py-3.5 flex items-center justify-between gap-4 cursor-pointer"
          >
            <span className="flex items-center gap-3">
              <span className="relative w-9 h-9 rounded-full bg-[#ff3300] flex items-center justify-center text-white shrink-0">
                <ShoppingBag size={16} />
                <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-white text-[#292929] text-[10px] font-bold flex items-center justify-center tabular-nums">
                  {totalCount}
                </span>
              </span>
              <span className="text-left leading-tight">
                <span className="block text-[11px] uppercase tracking-[0.08em] text-white/75 font-semibold">
                  {tableNo ? `Table ${tableNo} · ` : ''}
                  {totalCount} {totalCount === 1 ? 'item' : 'items'}
                </span>
                <span className="block font-display font-bold text-[17px] tabular-nums text-white">
                  ₹{totalPrice}
                </span>
              </span>
            </span>

            <span className="inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.06em] bg-white/15 px-3.5 py-2 rounded-full">
              <span>View Order</span>
              <MessageCircle size={14} />
            </span>
          </button>
        </div>
      )}

      {/* Slide-over Order Drawer */}
      {drawerOpen && (
        <div
          className="no-print fixed inset-0 z-[120] bg-black/55 backdrop-blur-[3px] flex justify-end"
          onClick={() => setDrawerOpen(false)}
        >
          <aside
            className="w-full max-w-[440px] h-full paper-surface shadow-2xl flex flex-col border-l border-black/10"
            onClick={(e) => e.stopPropagation()}
            aria-label="WhatsApp quick order drawer"
          >
            {/* Header */}
            <div className="px-6 py-4 border-b border-black/10 flex items-center justify-between bg-white/80 backdrop-blur-md">
              <div>
                <div className="flex items-center gap-2">
                  <p className="font-display italic text-[#ff3300] text-[14px]">Quick Order</p>
                  <span className="px-2 py-0.5 rounded-full bg-[#292929] text-white text-[10px] font-bold tracking-[0.06em] tabular-nums">
                    #{orderToken}
                  </span>
                  {tableNo && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#ff3300]/12 text-[#ff3300] text-[10px] font-bold tracking-[0.05em]">
                      <MapPin size={10} />
                      T-{tableNo}
                    </span>
                  )}
                </div>
                <h2 className="font-display font-bold text-[#323246] text-[22px] leading-tight mt-0.5">
                  Your Momo Bag ({totalCount})
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close order drawer"
                className="glass-btn-light w-10 h-10 flex items-center justify-center cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-5 py-5 space-y-4">
              {/* When bag is empty AND user just sent an order, show safe receipt + "Order More Items" */}
              {items.length === 0 && lastOrder ? (
                <div className="bg-white rounded-2xl p-6 border border-[#1f9d55]/30 text-center space-y-4 shadow-[0_8px_24px_rgba(0,0,0,0.05)]">
                  <CheckCircle2 size={42} className="text-[#1f9d55] mx-auto" />
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5e646a]">
                      Order Sent · Bag Cleared
                    </p>
                    <p className="font-display font-extrabold text-[#292929] text-[36px] leading-none mt-1 tabular-nums">
                      #{lastOrder.token}
                    </p>
                    <p className="font-display italic text-[#ff3300] text-[16px] mt-2">
                      <strong>{lastOrder.name}</strong>
                      {lastOrder.tableNo ? ` · Table ${lastOrder.tableNo}` : ` · ${lastOrder.orderMode}`}
                    </p>
                  </div>

                  <p className="text-[12.5px] text-[#5e646a] leading-[21px]">
                    Hit <strong>Send</strong> in WhatsApp, then pay{' '}
                    <strong className="text-[#292929] tabular-nums">₹{lastOrder.total}</strong> at
                    the counter / UPI so our kitchen starts steaming fresh.
                  </p>

                  <div className="pt-2 space-y-2.5">
                    <button
                      type="button"
                      onClick={handleOrderMore}
                      className="glass-btn-dark w-full py-3 px-5 inline-flex items-center justify-center gap-2 font-display font-bold text-[14px] cursor-pointer"
                    >
                      <Plus size={16} />
                      <span>Order More Items</span>
                    </button>

                    <a
                      href={lastOrder.waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="glass-btn-accent w-full py-3 px-5 inline-flex items-center justify-center gap-2 font-display font-bold text-[14px]"
                    >
                      <MessageCircle size={16} />
                      <span>Re-open WhatsApp Receipt</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => handleCopyText(lastOrder.text)}
                      className="glass-btn-light w-full py-2.5 px-5 inline-flex items-center justify-center gap-2 text-[12px] font-semibold cursor-pointer"
                    >
                      {copied ? <Check size={14} className="text-[#1f9d55]" /> : <Copy size={14} />}
                      <span>{copied ? 'Order Copied!' : 'Copy Last Order Text'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={dismissLastOrder}
                      className="w-full py-1.5 text-[11.5px] text-[#5e646a] hover:text-[#ff3300] underline cursor-pointer"
                    >
                      Dismiss receipt
                    </button>
                  </div>
                </div>
              ) : items.length === 0 ? (
                <div className="text-center py-16 px-4">
                  <ShoppingBag size={36} className="mx-auto text-[#5e646a]/40 mb-3" />
                  <p className="font-display font-bold text-[#323246] text-[18px]">
                    Your bag is empty
                  </p>
                  <p className="text-[#5e646a] text-[13px] mt-1">
                    Add your favourite steamed, kurkure, laphing or tandoor momos from the menu.
                  </p>
                </div>
              ) : (
                <>
                  {/* Add-on link notice if same user is placing another order */}
                  {lastOrder && (
                    <div className="rounded-xl bg-white/85 border border-[#ff3300]/25 px-3.5 py-2.5 text-[11.5px] text-[#323246] flex items-center justify-between gap-2">
                      <span>
                        Adding extra after{' '}
                        <strong className="text-[#ff3300] tabular-nums">#{lastOrder.token}</strong>{' '}
                        — linked automatically!
                      </span>
                      <button
                        type="button"
                        onClick={dismissLastOrder}
                        className="text-[11px] text-[#5e646a] hover:text-[#ff3300] underline shrink-0 cursor-pointer"
                      >
                        Unlink
                      </button>
                    </div>
                  )}

                  {items.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center gap-3.5 bg-white/90 rounded-2xl p-3 border border-black/[0.06] shadow-[0_4px_14px_rgba(0,0,0,0.03)]"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-16 h-16 rounded-xl object-cover shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <VegBadge type={item.type} />
                          <h3 className="font-display font-bold text-[#323246] text-[14.5px] truncate">
                            {item.name}
                          </h3>
                        </div>
                        <p className="text-[11.5px] text-[#5e646a] mt-0.5 tabular-nums">
                          {item.variant ? `${item.variant} · ` : ''}₹{item.price} each
                        </p>

                        <div className="mt-2 flex items-center justify-between">
                          <div className="inline-flex items-center rounded-full glass-seg-track p-0.5 gap-1">
                            <button
                              type="button"
                              onClick={() => decrementItem(item.id)}
                              aria-label={`Decrease quantity of ${item.name}`}
                              className="w-6 h-6 rounded-full bg-white text-[#292929] flex items-center justify-center hover:text-[#ff3300] cursor-pointer"
                            >
                              <Minus size={12} />
                            </button>
                            <span className="min-w-[22px] text-center text-[12px] font-bold text-[#292929] tabular-nums">
                              {item.qty}
                            </span>
                            <button
                              type="button"
                              disabled={item.qty >= MAX_QTY_PER_ITEM}
                              onClick={() => addItem(item)}
                              aria-label={`Increase quantity of ${item.name}`}
                              className="w-6 h-6 rounded-full bg-[#292929] text-white flex items-center justify-center hover:bg-[#ff3300] disabled:opacity-40 cursor-pointer"
                            >
                              <Plus size={12} />
                            </button>
                          </div>

                          <div className="flex items-center gap-2.5">
                            <span className="font-display font-bold text-[#ff3300] text-[14.5px] tabular-nums">
                              ₹{item.price * item.qty}
                            </span>
                            <button
                              type="button"
                              onClick={() => removeItem(item.id)}
                              aria-label={`Remove ${item.name}`}
                              className="text-[#5e646a]/60 hover:text-[#ff3300] cursor-pointer"
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}

                  {/* Customer details */}
                  <div className="pt-4 mt-4 border-t border-black/10 space-y-3">
                    <div className="grid grid-cols-2 gap-2 glass-seg-track rounded-full p-1">
                      {['Takeaway', 'Dine-in'].map((mode) => (
                        <button
                          key={mode}
                          type="button"
                          onClick={() => setOrderMode(mode)}
                          className={`py-2 text-[11.5px] font-semibold uppercase tracking-[0.06em] rounded-full cursor-pointer ${
                            orderMode === mode
                              ? 'glass-btn-dark'
                              : 'text-[#323246]/80 hover:text-[#ff3300]'
                          }`}
                        >
                          {mode}
                        </button>
                      ))}
                    </div>

                    {orderMode === 'Dine-in' && tableNo && (
                      <div className="flex items-center justify-between px-3.5 py-2 rounded-xl bg-[#ff3300]/[0.07] border border-[#ff3300]/25 text-[12px]">
                        <span className="inline-flex items-center gap-1.5 font-semibold text-[#323246]">
                          <MapPin size={13} className="text-[#ff3300]" />
                          Verified Table {tableNo}
                        </span>
                        <button
                          type="button"
                          onClick={clearTableNo}
                          className="text-[11px] text-[#ff3300] underline cursor-pointer"
                        >
                          Clear
                        </button>
                      </div>
                    )}

                    <div>
                      <label
                        htmlFor="moyumee-customer-name"
                        className="block text-[11px] font-semibold uppercase tracking-[0.06em] text-[#323246] mb-1"
                      >
                        Your Name (for pickup callout) <span className="text-[#ff3300]">*</span>
                      </label>
                      <input
                        id="moyumee-customer-name"
                        type="text"
                        required
                        maxLength={30}
                        value={customerName}
                        onChange={(e) => {
                          setCustomerName(e.target.value);
                          if (nameError && e.target.value.trim().length >= 2) setNameError('');
                        }}
                        placeholder="e.g. Rahul"
                        className={`w-full h-11 px-4 rounded-xl bg-white border text-[13px] text-[#222] focus:outline-none ${
                          nameError
                            ? 'border-[#ff3300] ring-2 ring-[#ff3300]/15'
                            : 'border-black/15 focus:border-[#ff3300]'
                        }`}
                      />
                      {nameError && (
                        <p className="mt-1 inline-flex items-center gap-1 text-[11.5px] text-[#d92b00]">
                          <AlertCircle size={12} />
                          <span>{nameError}</span>
                        </p>
                      )}
                    </div>

                    <input
                      type="text"
                      maxLength={80}
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      placeholder="Spice level / extra chutney note (optional)"
                      className="w-full h-11 px-4 rounded-xl bg-white border border-black/10 text-[13px] text-[#222] focus:outline-none focus:border-[#ff3300]"
                    />

                    <div className="flex items-center justify-between text-[11.5px]">
                      <button
                        type="button"
                        onClick={clearCart}
                        className="text-[#5e646a] hover:text-[#ff3300] underline cursor-pointer"
                      >
                        Clear bag
                      </button>
                      <button
                        type="button"
                        onClick={() => handleCopyText(orderText)}
                        className="inline-flex items-center gap-1 text-[#5e646a] hover:text-[#ff3300] cursor-pointer"
                      >
                        {copied ? <Check size={12} className="text-[#1f9d55]" /> : <Copy size={12} />}
                        <span>{copied ? 'Copied!' : 'Copy text'}</span>
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Sticky Checkout Footer */}
            {items.length > 0 && (
              <div className="px-6 py-4 border-t border-black/10 bg-white/90 backdrop-blur-md space-y-2.5">
                <div className="flex items-baseline justify-between">
                  <span className="text-[12px] uppercase tracking-[0.08em] text-[#5e646a] font-semibold">
                    Total · Token #{orderToken}
                  </span>
                  <span className="font-display font-extrabold text-[#323246] text-[24px] tabular-nums">
                    ₹{totalPrice}
                  </span>
                </div>

                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleSendClick}
                  className={`w-full py-3.5 px-6 inline-flex items-center justify-center gap-2.5 font-display font-bold text-[15px] ${
                    !isBlocked
                      ? 'glass-btn-accent'
                      : 'glass-btn-dark opacity-85'
                  }`}
                >
                  <MessageCircle size={17} />
                  <span>
                    {cooldownLeftSec > 0
                      ? `Wait ${cooldownLeftSec}s before next order`
                      : isNameValid
                      ? 'Send Order on WhatsApp'
                      : 'Enter Name to Order'}
                  </span>
                </a>

                <p className="text-[10.5px] text-center text-[#5e646a] leading-snug">
                  Bag clears automatically on send · Pay at counter / UPI to start steaming.
                  <br />
                  Orders go to <strong>{BRAND.whatsappDisplay}</strong>
                </p>
              </div>
            )}
          </aside>
        </div>
      )}
    </>
  );
}
