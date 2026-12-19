import React, { useState } from 'react';
import { Flame, MessageCircle, Minus, Phone, Plus } from 'lucide-react';
import { BRAND, MENU_CATEGORIES } from '../data/moyumee';
import { PageHero } from '../components/PageHero';
import { SectionTitle, VegBadge } from '../components/Ornaments';
import { useCart } from '../context/CartContext';
import { Reveal } from '../components/Reveal';
import { ChiliIcon, ChopstickMomoIcon, SteamerIcon } from '../components/HimalayanIcons';

function AddOrderRow({ item, category }) {
  const { addItem, decrementItem, getQty } = useCart();

  if (category.pricingType === 'half-full') {
    const halfId = `${category.id}:${item.name}:Half`;
    const fullId = `${category.id}:${item.name}:Full`;
    const halfQty = getQty(halfId);
    const fullQty = getQty(fullId);

    return (
      <div className="mt-4 pt-3.5 border-t border-black/[0.07] grid grid-cols-2 gap-2.5">
        {/* Half stepper / add */}
        {halfQty > 0 ? (
          <div className="flex items-center justify-between rounded-full bg-[#292929] text-white px-1.5 py-1">
            <button
              type="button"
              onClick={() => decrementItem(halfId)}
              aria-label={`Remove one Half ${item.name}`}
              className="w-6 h-6 rounded-full bg-white/15 flex items-center justify-center hover:bg-[#ff3300] cursor-pointer"
            >
              <Minus size={12} />
            </button>
            <span className="text-[11px] font-semibold tabular-nums">
              H × {halfQty}
            </span>
            <button
              type="button"
              onClick={() =>
                addItem({
                  id: halfId,
                  name: item.name,
                  variant: 'Half',
                  price: item.half,
                  image: item.image,
                  type: item.type,
                })
              }
              aria-label={`Add one more Half ${item.name}`}
              className="w-6 h-6 rounded-full bg-[#ff3300] flex items-center justify-center cursor-pointer"
            >
              <Plus size={12} />
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() =>
              addItem({
                id: halfId,
                name: item.name,
                variant: 'Half',
                price: item.half,
                image: item.image,
                type: item.type,
              })
            }
            className="glass-btn-light py-2 px-3 inline-flex items-center justify-center gap-1 text-[11.5px] font-semibold tabular-nums cursor-pointer"
          >
            <Plus size={13} />
            <span>Half ₹{item.half}</span>
          </button>
        )}

        {/* Full stepper / add */}
        {fullQty > 0 ? (
          <div className="flex items-center justify-between rounded-full bg-[#292929] text-white px-1.5 py-1">
            <button
              type="button"
              onClick={() => decrementItem(fullId)}
              aria-label={`Remove one Full ${item.name}`}
              className="w-6 h-6 rounded-full bg-white/15 flex items-center justify-center hover:bg-[#ff3300] cursor-pointer"
            >
              <Minus size={12} />
            </button>
            <span className="text-[11px] font-semibold tabular-nums">
              F × {fullQty}
            </span>
            <button
              type="button"
              onClick={() =>
                addItem({
                  id: fullId,
                  name: item.name,
                  variant: 'Full',
                  price: item.full,
                  image: item.image,
                  type: item.type,
                })
              }
              aria-label={`Add one more Full ${item.name}`}
              className="w-6 h-6 rounded-full bg-[#ff3300] flex items-center justify-center cursor-pointer"
            >
              <Plus size={12} />
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() =>
              addItem({
                id: fullId,
                name: item.name,
                variant: 'Full',
                price: item.full,
                image: item.image,
                type: item.type,
              })
            }
            className="glass-btn-light py-2 px-3 inline-flex items-center justify-center gap-1 text-[11.5px] font-semibold tabular-nums cursor-pointer"
          >
            <Plus size={13} />
            <span>Full ₹{item.full}</span>
          </button>
        )}
      </div>
    );
  }

  // Single-price / add-on dish
  const unitPrice = item.price ?? 10;
  const variant = item.note || (item.type === 'addon' ? 'Add-On' : 'Plate');
  const itemId = `${category.id}:${item.name}:${variant}`;
  const qty = getQty(itemId);

  return (
    <div className="mt-4 pt-3.5 border-t border-black/[0.07] flex items-center justify-between gap-3">
      <span className="text-[12.5px] font-semibold text-[#323246] tabular-nums">
        <strong className="text-[#ff3300]">{item.priceLabel || `₹${unitPrice}`}</strong>
        {item.note && (
          <span className="text-[#5e646a] font-normal text-[11px] ml-1.5">
            ({item.note})
          </span>
        )}
      </span>

      {qty > 0 ? (
        <div className="inline-flex items-center rounded-full bg-[#292929] text-white px-1.5 py-1 gap-2">
          <button
            type="button"
            onClick={() => decrementItem(itemId)}
            aria-label={`Remove one ${item.name}`}
            className="w-6 h-6 rounded-full bg-white/15 flex items-center justify-center hover:bg-[#ff3300] cursor-pointer"
          >
            <Minus size={12} />
          </button>
          <span className="min-w-[16px] text-center text-[11.5px] font-bold tabular-nums">
            {qty}
          </span>
          <button
            type="button"
            onClick={() =>
              addItem({
                id: itemId,
                name: item.name,
                variant,
                price: unitPrice,
                image: item.image,
                type: item.type,
              })
            }
            aria-label={`Add one more ${item.name}`}
            className="w-6 h-6 rounded-full bg-[#ff3300] flex items-center justify-center cursor-pointer"
          >
            <Plus size={12} />
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() =>
            addItem({
              id: itemId,
              name: item.name,
              variant,
              price: unitPrice,
              image: item.image,
              type: item.type,
            })
          }
          className="glass-btn-dark px-4 py-2 inline-flex items-center gap-1.5 text-[11.5px] font-semibold uppercase tracking-[0.05em] cursor-pointer"
        >
          <Plus size={13} />
          <span>Add</span>
        </button>
      )}
    </div>
  );
}

export function MenuPage() {
  const [groupFilter, setGroupFilter] = useState('all'); // all | classic | special
  const [dietFilter, setDietFilter] = useState('all'); // all | veg | non-veg

  const filteredCategories = MENU_CATEGORIES.filter((cat) =>
    groupFilter === 'all' ? true : cat.group === groupFilter
  )
    .map((cat) => ({
      ...cat,
      items: cat.items.filter((item) => {
        if (dietFilter === 'all') return true;
        if (dietFilter === 'veg') return item.type === 'veg' || item.type === 'addon';
        return item.type === 'non-veg' || item.type === 'addon';
      }),
    }))
    .filter((cat) => cat.items.length > 0);

  return (
    <div className="paper-surface">
      <PageHero
        eyebrow="Our menu"
        title="Fresh Darjeeling Flavours"
        subtitle={BRAND.menuSubtitle}
        image="/images/hero-feast.jpg"
        bottomColor="#faf7f2"
      />

      <section className="py-16 lg:py-24 paper-surface pb-28">
        <div className="max-w-[1224px] w-[92%] mx-auto">
          {/* Compact Warm Editorial + Liquid Glass Filter Bar (alive & symmetric on mobile + desktop) */}
          <div className="no-print mb-10 rounded-[22px] bg-[#fffdfb]/90 backdrop-blur-xl p-3 sm:p-3.5 border border-[#e6dfd2] shadow-[0_12px_34px_rgba(34,24,16,0.06)] flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
            {/* Row 1: Single-row 3-column category tabs with custom icons (clean, no numbers) */}
            <div
              role="tablist"
              aria-label="Menu categories"
              className="grid grid-cols-3 gap-1.5 p-1 rounded-[16px] bg-[#f2ece1] border border-[#e7dfd1] lg:flex-1 lg:max-w-[540px]"
            >
              {[
                {
                  key: 'all',
                  short: 'All',
                  label: 'All Menu',
                  Icon: SteamerIcon,
                },
                {
                  key: 'classic',
                  short: 'Classic',
                  label: 'Classic Momos',
                  Icon: ChopstickMomoIcon,
                },
                {
                  key: 'special',
                  short: 'Special',
                  label: 'Specials',
                  Icon: ChiliIcon,
                },
              ].map(({ key, short, label, Icon }) => {
                const isActive = groupFilter === key;
                return (
                  <button
                    key={key}
                    role="tab"
                    aria-selected={isActive}
                    type="button"
                    onClick={() => setGroupFilter(key)}
                    className={`w-full px-2 sm:px-4 py-2.5 rounded-[12px] inline-flex items-center justify-center gap-1.5 sm:gap-2 text-[11px] sm:text-[11.5px] font-semibold uppercase tracking-[0.05em] whitespace-nowrap cursor-pointer transition-all ${
                      isActive
                        ? 'glass-btn-dark !rounded-[12px] text-white'
                        : 'text-[#3b332b]/80 hover:text-[#ff3300] hover:bg-white/65'
                    }`}
                  >
                    <Icon
                      className={`w-4 h-4 shrink-0 ${
                        isActive ? 'text-[#ff5a33]' : 'text-[#8b7d6b]'
                      }`}
                    />
                    <span className="sm:hidden">{short}</span>
                    <span className="hidden sm:inline">{label}</span>
                  </button>
                );
              })}
            </div>

            {/* Row 2: Full-width symmetric diet pills with real Veg/Non-Veg dots */}
            <div
              role="tablist"
              aria-label="Dietary preference"
              className="grid grid-cols-3 gap-1 p-1 rounded-full bg-[#f2ece1] border border-[#e7dfd1] lg:min-w-[300px]"
            >
              {[
                { key: 'all', label: 'All', dot: null },
                { key: 'veg', label: 'Veg', dot: '#1f9d55' },
                { key: 'non-veg', label: 'Chicken', dot: '#e3342f' },
              ].map((d) => {
                const isActive = dietFilter === d.key;
                return (
                  <button
                    key={d.key}
                    role="tab"
                    aria-selected={isActive}
                    type="button"
                    onClick={() => setDietFilter(d.key)}
                    className={`w-full px-2 sm:px-3.5 py-2.5 rounded-full inline-flex items-center justify-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.05em] whitespace-nowrap cursor-pointer transition-all ${
                      isActive
                        ? 'glass-btn-accent'
                        : 'text-[#3b332b]/80 hover:text-[#ff3300] hover:bg-white/65'
                    }`}
                  >
                    {d.dot && (
                      <span
                        className={`w-2 h-2 rounded-full shrink-0 ${
                          isActive ? 'bg-white' : ''
                        }`}
                        style={isActive ? undefined : { backgroundColor: d.dot }}
                        aria-hidden="true"
                      />
                    )}
                    <span>{d.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Menu Categories Grid with Seamless 4-Side Vignette + WhatsApp Quick Order */}
          <div className="space-y-16">
            {filteredCategories.map((cat) => (
              <Reveal key={cat.id}>
                <div className="section-card-blend">
                  {/* Category Hero Strip */}
                  <div className="vignette-dark relative h-[195px] sm:h-[235px] overflow-hidden bg-[#292929]">
                    <img
                      src={cat.image}
                      alt={cat.name}
                      className="w-full h-full object-cover opacity-82"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 z-[1] bg-gradient-to-r from-black/82 via-black/48 to-black/28"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-16 z-[3] bg-gradient-to-t from-[#fffdfb] via-[#fffdfb]/35 to-transparent pointer-events-none"
                    />
                    <div className="absolute inset-0 z-10 flex items-center justify-between px-6 sm:px-10 pb-3">
                      <div>
                        <div className="flex items-center gap-2.5 mb-1.5">
                          <span className="font-display italic text-[#ff3300] text-[16px] drop-shadow-[0_1px_4px_rgba(0,0,0,0.85)]">
                            {cat.num} {cat.badge}
                          </span>
                          {cat.spiceLevel && (
                            <span
                              className="inline-flex items-center gap-0.5 text-[#ff3300]"
                              title={`Spice level: ${cat.spiceLevel}`}
                            >
                              {Array.from({ length: cat.spiceLevel }).map((_, i) => (
                                <Flame key={i} size={14} fill="#ff3300" />
                              ))}
                            </span>
                          )}
                        </div>
                        <h2 className="font-display font-extrabold text-white text-[28px] sm:text-[34px] drop-shadow-[0_2px_8px_rgba(0,0,0,0.65)]">
                          {cat.name}
                        </h2>
                        <p className="text-white/88 text-[13px] mt-1 max-w-xl leading-[22px] drop-shadow-[0_1px_4px_rgba(0,0,0,0.75)]">
                          {cat.tagline}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Dish Cards */}
                  <div className="p-5 sm:p-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {cat.items.map((item) => (
                      <article
                        key={item.name}
                        className="card-blend group overflow-hidden flex flex-col"
                      >
                        <div className="vignette-card-merge relative h-[205px] overflow-hidden bg-[#292929]">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                          />
                          <div className="absolute top-3 left-3 z-10 shadow-sm">
                            <VegBadge type={item.type} />
                          </div>
                          {cat.pricingType === 'half-full' ? (
                            <div className="glass-btn-dark absolute bottom-4 right-3.5 z-10 px-3.5 py-1.5 font-display text-[12.5px] font-bold tabular-nums">
                              H ₹{item.half} <span className="text-white/45 mx-1">|</span> F ₹
                              {item.full}
                            </div>
                          ) : (
                            <div className="glass-btn-dark absolute bottom-4 right-3.5 z-10 px-3.5 py-1.5 font-display text-[13.5px] font-bold tabular-nums">
                              {item.priceLabel || `₹${item.price}`}
                            </div>
                          )}
                        </div>

                        <div className="px-5 pt-2 pb-5 flex-1 flex flex-col relative z-10">
                          <h3 className="font-display font-bold text-[#323246] text-[18px] leading-[1.3]">
                            {item.name}
                          </h3>
                          {item.note && (
                            <span className="text-[11px] font-semibold uppercase tracking-wider text-[#ff3300] mt-1">
                              {item.note}
                            </span>
                          )}
                          <p className="text-[#5e646a] text-[12.5px] leading-[21px] mt-2 flex-1">
                            {item.desc}
                          </p>

                          <div className="no-print">
                            <AddOrderRow item={item} category={cat} />
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Direct Order Strip */}
          <Reveal className="no-print mt-16">
            <div className="vignette-dark rounded-[24px] bg-[#292929] p-8 sm:p-12 text-center shadow-[0_20px_50px_rgba(0,0,0,0.18)] overflow-hidden">
              <div className="relative z-10">
                <SectionTitle
                  eyebrow="Craving fresh momos?"
                  title="Order Directly or Book Party Trays"
                  theme="dark"
                  className="mb-6"
                />
                <div className="flex flex-wrap items-center justify-center gap-4">
                  <a
                    href={BRAND.phoneHref}
                    className="glass-btn-accent inline-flex items-center justify-center gap-3 px-7 py-3.5 font-display text-[14px] min-w-[210px]"
                  >
                    <Phone size={15} />
                    <span>Call {BRAND.phoneDisplay}</span>
                  </a>
                  <a
                    href={BRAND.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass-btn-hero inline-flex items-center justify-center gap-3 px-7 py-3.5 font-display text-[14px] min-w-[210px]"
                  >
                    <MessageCircle size={15} />
                    <span>Order on WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
