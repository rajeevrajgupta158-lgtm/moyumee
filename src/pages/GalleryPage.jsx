import React, { useState } from 'react';
import { Expand, X } from 'lucide-react';
import { GALLERY_FILTERS, GALLERY_ITEMS } from '../data/moyumee';
import { PageHero } from '../components/PageHero';

export function GalleryPage() {
  const [filter, setFilter] = useState('All Images');
  const [selected, setSelected] = useState(null);

  const items =
    filter === 'All Images'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === filter);

  return (
    <div className="bg-white">
      <PageHero
        eyebrow="Visual Feast"
        title="Moyumee Gallery"
        subtitle="Freshly steamed, golden fried, crunchy kurkure, Tibetan laphing, jhol momos & smoky tandoor platters."
        image="/images/hero-tandoor.jpg"
        bottomColor="#faf7f2"
      />

      <section className="py-16 lg:py-24 paper-surface">
        <div className="max-w-[1224px] w-[92%] mx-auto">
          {/* Compact Warm Editorial Filter Bar */}
          <div className="mb-12 max-w-[920px] mx-auto rounded-[20px] bg-[#fffdfb]/90 backdrop-blur-xl p-2 border border-[#e6dfd2] shadow-[0_10px_30px_rgba(34,24,16,0.055)]">
            <div className="flex sm:grid sm:grid-cols-5 gap-1.5 overflow-x-auto p-1 rounded-[14px] bg-[#f2ece1] border border-[#e7dfd1]">
              {GALLERY_FILTERS.map((cat) => {
                const isActive = filter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setFilter(cat)}
                    className={`shrink-0 sm:w-full px-3.5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.05em] whitespace-nowrap cursor-pointer text-center rounded-full transition-all ${
                      isActive
                        ? 'glass-btn-dark'
                        : 'text-[#3b332b]/80 hover:text-[#ff3300] hover:bg-white/65'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Responsive Image Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelected(item)}
                className="vignette-dark group relative h-[265px] rounded-2xl overflow-hidden bg-[#292929] text-left shadow-[0_12px_32px_rgba(0,0,0,0.12)] hover:shadow-[0_18px_42px_rgba(0,0,0,0.2)] transition-all duration-300 cursor-pointer"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 z-[1] bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-85 group-hover:opacity-95 transition-opacity" />
                <div className="glass-icon-dark absolute top-4 right-4 z-10 w-9 h-9 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Expand size={15} />
                </div>
                <div className="absolute bottom-0 left-0 right-0 z-10 p-5">
                  <p className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#ff3300] drop-shadow-[0_1px_3px_rgba(0,0,0,0.9)]">
                    {item.category}
                  </p>
                  <h3 className="font-display font-bold text-white text-[18px] mt-0.5 drop-shadow-[0_1px_4px_rgba(0,0,0,0.85)]">
                    {item.title}
                  </h3>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4"
          onClick={() => setSelected(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-[#292929] border border-white/15 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close lightbox"
              className="glass-icon-dark absolute top-3 right-3 z-10 w-10 h-10 flex items-center justify-center cursor-pointer"
            >
              <X size={20} />
            </button>
            <div className="vignette-merge-dark overflow-hidden bg-[#292929]">
              <img
                src={selected.image}
                alt={selected.title}
                className="w-full max-h-[70vh] object-cover"
              />
            </div>
            <div className="p-6">
              <p className="text-[11px] uppercase tracking-[0.14em] text-[#ff3300] font-semibold">
                {selected.category}
              </p>
              <h3 className="font-display font-bold text-white text-[22px] mt-1">
                {selected.title}
              </h3>
              <p className="text-white/75 text-[13.5px] mt-1.5">{selected.caption}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
