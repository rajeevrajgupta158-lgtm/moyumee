import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Quote, Star } from 'lucide-react';
import { BRAND, GOALS } from '../data/moyumee';
import { PageHero } from '../components/PageHero';
import { DotSeparator, SectionTitle } from '../components/Ornaments';
import { HimalayanGoalIcon } from '../components/HimalayanIcons';
import { Reveal } from '../components/Reveal';

export function HighlightsPage() {
  return (
    <div className="paper-surface">
      <PageHero
        eyebrow="Our Standards & Values"
        title="Our Promise & Goals"
        subtitle="Fresh handmade Darjeeling momos with a zero-frozen daily promise — CBD Belapur, Sec-15."
        image="/images/hero-laphing.jpg"
        bottomColor="#faf7f2"
      />

      <section className="py-20 lg:py-24 paper-surface">
        <div className="max-w-[1224px] w-[92%] mx-auto">
          <SectionTitle
            eyebrow="What Moyumee stands for"
            title="What We Refuse to Freeze"
            theme="light"
            className="mb-16"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-14">
            {GOALS.map((goal, idx) => (
              <Reveal key={goal.index} delay={idx * 60}>
                <div className="relative h-full rounded-2xl bg-[#fffdfb] px-8 pt-16 pb-10 text-center shadow-[0_14px_38px_rgba(34,24,16,0.055)] ring-1 ring-black/[0.045]">
                  <div className="w-[78px] h-[78px] rounded-full bg-[#292929] border-[6px] border-[#fffdfb] shadow-md absolute -top-[39px] left-1/2 -translate-x-1/2 flex items-center justify-center text-[#ff3300]">
                    <HimalayanGoalIcon index={goal.index} className="w-7 h-7" />
                  </div>
                  <Quote size={26} className="text-[#ff3300]/20 absolute top-5 left-5" />
                  <Quote
                    size={26}
                    className="text-[#ff3300]/20 absolute bottom-5 right-5 rotate-180"
                  />

                  <div className="flex items-center justify-center gap-1 mb-3 text-[#ff3300]">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} size={13} fill="#ff3300" />
                    ))}
                  </div>
                  <h3 className="font-display font-bold text-[#323246] text-[19px]">
                    {goal.title}
                  </h3>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#ff3300] mt-1 mb-4">
                    {goal.badge}
                  </p>
                  <p className="font-display italic text-[#5e646a] text-[14px] leading-[25px]">
                    “{goal.quote}”
                  </p>
                  <span className="absolute bottom-5 left-6 font-display font-bold text-[#ff3300] text-[14px] tabular-nums">
                    {goal.index}
                  </span>
                  <DotSeparator color="muted" count={3} className="mt-6" />
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-16">
            <div className="rounded-2xl bg-[#fffdfb] border border-dashed border-[#ff3300]/45 p-8 sm:p-10 text-center">
              <p className="font-display italic text-[#ff3300] text-[17px]">
                Customer Reviews Ready
              </p>
              <h3 className="font-display font-bold text-[#323246] text-[24px] mt-1">
                Tried Moyumee in CBD Belapur?
              </h3>
              <p className="text-[#5e646a] text-[13.5px] leading-[24px] max-w-xl mx-auto mt-3">
                Share your experience with us on Instagram{' '}
                <a
                  href={BRAND.instagramHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#ff3300] font-semibold hover:underline"
                >
                  {BRAND.instagramHandle}
                </a>
                . Real verified customer reviews can easily be featured right here.
              </p>
              <Link
                to="/menu"
                className="mch-btn glass-btn-dark mt-6 inline-flex items-center gap-3 px-7 py-3.5 font-display text-[13.5px]"
              >
                <span>Browse Our Menu</span>
                <span className="mch-btn-icon">
                  <ArrowRight size={15} />
                </span>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
