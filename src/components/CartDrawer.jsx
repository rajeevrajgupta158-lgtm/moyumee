import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  MapPin,
  MessageCircle,
  Minus,
  Plus,
  RotateCcw,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { BRAND } from '../data/moyumee';
import { VegBadge } from './Ornaments';

export function CartDrawer() {
  const {
    items,
    tableNo,
    setTableNo,
    orderToken,
    customerName,
    setCustomerName,
    drawerOpen,
    setDrawerOpen,
    addItem,
    decrementItem,
    removeItem,
    clearCart,
    startNewOrder,
    totalCount,
    totalPrice,
    buildOrderText,
    buildWhatsAppUrl,
  } = useCart();

  const [orderMode, setOrderMode] = useState(tableNo ? 'Dine-in' : 'Takeaway');
  const [note, setNote] = useState('');
  const [nameError, setNameError] = useState('');
  const [sentState, setSentState] = useState(false);
  const [copied, setCopied] = useState(false);

  // Auto-switch to Dine-in whenever a table QR param is detected
  useEffect(() => {
    if (tableNo) setOrderMode('Dine-in');
  }, [tableNo]);

  // Reset sent view whenever user edits the bag
  useEffect(() => {
    if (items.length === 0) setSentState(false);
  }, [items.length]);

  const cleanName = customerName.trim();
  const isNameValid = cleanName.length >= 2;
  const orderText = buildOrderText({ name: cleanName, orderMode, note });
  const waUrl = buildWhatsAppUrl({ name: cleanName, orderMode, note });

  const handleSendClick = (e) => {
    if (!isNameValid) {
      e.preventDefault();
      setNameError('Please enter your name (min 2 letters) so we can call you at pickup.');
      const input = document.getElementById('moyumee-customer-name');
      if (input) input.focus();
      return;
    }
    setNameError('');
    setSentState(true);
  };

  const handleCopyOrder = async () => {
    try {
      await navigator.clipboard.writeText(orderText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleNewOrder = () => {
    startNewOrder();
    setNote('');
    setSentState(false);
    setNameError('');
  };

  return (
    <>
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
                  <p className="font-display italic text-[#ff3300] text-[14px]">
                    Quick Order
                  </p>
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
              {items.length === 0 ? (
                <div className="text-center py-16 px-4">
                  <ShoppingBag size={36} className="mx-auto text-[#5e646a]/40 mb-3" />
                  <p className="font-display font-bold text-[#323246] text-[18px]">
                    Your bag is empty
                  </p>
                  <p className="text-[#5e646a] text-[13px] mt-1">
                    Add your favourite steamed, kurkure, laphing or tandoor momos from the menu.
                  </p>
                </div>
              ) : sentState ? (
                /* Confirmation View after opening WhatsApp */
                <div className="bg-white rounded-2xl p-6 border border-[#1f9d55]/30 text-center space-y-4 shadow-[0_8px_24px_rgba(0,0,0,0.05)]">
                  <CheckCircle2 size={42} className="text-[#1f9d55] mx-auto" />
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5e646a]">
                      Pickup Token
                    </p>
                    <p className="font-display font-extrabold text-[#292929] text-[36px] leading-none mt-1 tabular-nums">
                      #{orderToken}
                    </p>
                    <p className="font-display italic text-[#ff3300] text-[16px] mt-2">
                      Callout Name: <strong>{cleanName}</strong>
                      {orderMode === 'Dine-in' && tableNo ? ` · Table ${tableNo}` : ''}
                    </p>
                  </div>

                  <p className="text-[12.5px] text-[#5e646a] leading-[21px]">
                    Please hit <strong>Send</strong> inside WhatsApp, then pay{' '}
                    <strong className="text-[#292929] tabular-nums">₹{totalPrice}</strong> at the
                    counter / UPI so our kitchen starts steaming your fresh momos.
                  </p>

                  <div className="pt-2 space-y-2.5">
                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="glass-btn-accent w-full py-3 px-5 inline-flex items-center justify-center gap-2 font-display font-bold text-[14px]"
                    >
                      <MessageCircle size={16} />
                      <span>Open WhatsApp Again</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyOrder}
                      className="glass-btn-light w-full py-2.5 px-5 inline-flex items-center justify-center gap-2 text-[12px] font-semibold cursor-pointer"
                    >
                      {copied ? <Check size={14} className="text-[#1f9d55]" /> : <Copy size={14} />}
                      <span>{copied ? 'Order Copied!' : 'Copy Order Text (Fallback)'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleNewOrder}
                      className="w-full py-2 inline-flex items-center justify-center gap-1.5 text-[12px] text-[#5e646a] hover:text-[#ff3300] cursor-pointer"
                    >
                      <RotateCcw size={13} />
                      <span>Start New Order (Clears Bag)</span>
                    </button>
                  </div>
                </div>
              ) : (
                <>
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
                              onClick={() => addItem(item)}
                              aria-label={`Increase quantity of ${item.name}`}
                              className="w-6 h-6 rounded-full bg-[#292929] text-white flex items-center justify-center hover:bg-[#ff3300] cursor-pointer"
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

                  {/* Customer details (Name REQUIRED for Starbucks-style callout) */}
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
                          Serving at Table {tableNo}
                        </span>
                        <button
                          type="button"
                          onClick={() => setTableNo('')}
                          className="text-[11px] text-[#ff3300] underline cursor-pointer"
                        >
                          Change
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
                        onClick={handleCopyOrder}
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
            {items.length > 0 && !sentState && (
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
                    isNameValid
                      ? 'glass-btn-accent'
                      : 'glass-btn-dark opacity-90'
                  }`}
                >
                  <MessageCircle size={17} />
                  <span>
                    {isNameValid ? 'Send Order on WhatsApp' : 'Enter Name to Order'}
                  </span>
                </a>

                <p className="text-[10.5px] text-center text-[#5e646a] leading-snug">
                  Pay at counter / UPI after sending on WhatsApp to confirm &amp; start steaming.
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
