import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Flame, HeartHandshake, Leaf } from 'lucide-react';
import { BRAND, GOALS } from '../data/moyumee';
import { PageHero } from '../components/PageHero';
import { BrushEdge } from '../components/BrushEdge';
import { SectionTitle } from '../components/Ornaments';
import { HimalayanGoalIcon } from '../components/HimalayanIcons';

export function AboutPage() {
  return (
    <div className="bg-white">
      <PageHero
        eyebrow="About Moyumee"
        title="The Taste of Darjeeling"
        subtitle="Handmade fresh daily in CBD Belapur — no frozen dough, no frozen fillings, just true Himalayan warmth."
        image="/images/hero-momos.jpg"
        bottomColor="#faf7f2"
      />

      {/* Story Section */}
      <section className="py-20 lg:py-24 paper-surface">
        <div className="max-w-[1224px] w-[92%] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <div className="relative">
              <div className="vignette-editorial rounded-2xl border-4 border-white shadow-[0_18px_45px_rgba(0,0,0,0.14)] overflow-hidden">
                <img
                  src="/images/menu-paneer-momo.jpg"
                  alt="Handmade fresh momos at Moyumee"
                  className="w-full h-[360px] object-cover"
                />
              </div>
              <div
                aria-hidden="true"
                className="hidden sm:block -bottom-5 -right-5 absolute w-28 h-28 border-b-2 border-r-2 border-[#ff3300]/50 pointer-events-none"
              />
            </div>
          </div>

          <div className="lg:col-span-6">
            <SectionTitle
              eyebrow="Freshness first"
              title="No Frozen Momos, Ever."
              align="left"
              className="mb-6"
            />
            <p className="text-[#323246] font-medium text-[14.5px] leading-[27px] mb-4">
              At Moyumee, we serve authentic Darjeeling-style momos made fresh daily — never
              frozen, always high-quality, and priced just right.
            </p>
            <p className="text-[#5e646a] text-[13.5px] leading-[26px] mb-4">
              We don’t use frozen dough, frozen fillings, or pre-packed momos. Every momo is
              handmade fresh each day, giving you the same street-style taste you’d find in the
              hills of Darjeeling and Tibet.
            </p>
            <p className="text-[#5e646a] text-[13.5px] leading-[26px]">
              Located at <strong>{BRAND.addressFull}</strong>, Moyumee brings together classic
              steamers, crispy fried & crunchy kurkure favourites alongside rare regional
              specialties like Tibetan Laphing, Jhol Momo, Sadeko Momo Bhel, and smoky Tandoor
              Momos.
            </p>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-[#f9f9f9] border border-[#eeeeee] p-4 text-center">
                <Leaf size={20} className="text-[#ff3300] mx-auto mb-2" />
                <p className="font-display font-bold text-[#323246] text-[15px]">Fresh Daily</p>
                <p className="text-[11.5px] text-[#5e646a] mt-0.5">Zero frozen shortcuts</p>
              </div>
              <div className="bg-[#f9f9f9] border border-[#eeeeee] p-4 text-center">
                <Flame size={20} className="text-[#ff3300] mx-auto mb-2" />
                <p className="font-display font-bold text-[#323246] text-[15px]">7 Categories</p>
                <p className="text-[11.5px] text-[#5e646a] mt-0.5">Classic to Special</p>
              </div>
              <div className="bg-[#f9f9f9] border border-[#eeeeee] p-4 text-center">
                <HeartHandshake size={20} className="text-[#ff3300] mx-auto mb-2" />
                <p className="font-display font-bold text-[#323246] text-[15px]">Party Orders</p>
                <p className="text-[11.5px] text-[#5e646a] mt-0.5">Events & Offices</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dark Our Goal 3-Column Band (matching Moyumee's real Our Goal copy + mahindkar styling) */}
      <section className="relative bg-[#292929] py-28 overflow-hidden">
        <BrushEdge position="top" color="#faf7f2" />
        <div className="max-w-[1224px] w-[92%] mx-auto relative z-10">
          <SectionTitle
            eyebrow="What drives us"
            title="Our Goal"
            theme="dark"
            size="xl"
            className="mb-14"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {GOALS.slice(0, 3).map((goal) => (
              <div
                key={goal.index}
                className="relative rounded-2xl bg-white/[0.03] border border-white/15 p-9 text-center hover:border-[#ff3300]/70 transition-colors shadow-[0_14px_34px_rgba(0,0,0,0.22)]"
              >
                <div className="w-12 h-12 mx-auto mb-5 rounded-full border border-[#ff3300]/80 flex items-center justify-center text-[#ff3300]">
                  <HimalayanGoalIcon index={goal.index} className="w-6 h-6" />
                </div>
                <span className="font-display italic text-[#ff3300] text-[14px]">
                  {goal.index} {goal.badge}
                </span>
                <h3 className="font-display font-bold text-white text-[21px] mt-2 mb-3">
                  {goal.title}
                </h3>
                <p className="text-white/75 text-[13.5px] leading-[25px]">{goal.quote}</p>
              </div>
            ))}
          </div>
        </div>
        <BrushEdge position="bottom" color="#faf7f2" />
      </section>

      {/* Catering CTA */}
      <section className="py-20 paper-surface">
        <div className="max-w-[900px] w-[92%] mx-auto text-center">
          <p className="font-display italic text-[#ff3300] text-[18px] mb-2">
            {BRAND.cateringHeadline}
          </p>
          <h2 className="font-display font-extrabold text-[#323246] text-[30px] sm:text-[36px]">
            {BRAND.cateringTagline}
          </h2>
          <p className="text-[#5e646a] text-[14px] leading-[26px] mt-4 max-w-xl mx-auto">
            Planning a birthday celebration, office gathering, or community event in Navi Mumbai?
            Call or message Moyumee for fresh crowd-favourite momo trays.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/contact"
              className="mch-btn glass-btn-dark inline-flex items-center justify-center gap-4 px-7 py-3.5 font-display text-[14px] min-w-[210px]"
            >
              <span>Book Party Catering</span>
              <span className="mch-btn-icon">
                <ArrowRight size={15} />
              </span>
            </Link>
            <Link
              to="/menu"
              className="glass-btn-light inline-flex items-center justify-center gap-3 px-7 py-3.5 font-display text-[14px] min-w-[180px]"
            >
              Explore Menu
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
