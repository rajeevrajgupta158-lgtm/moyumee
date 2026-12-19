import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowDown,
  ArrowRight,
  Award,
  ChevronLeft,
  ChevronRight,
  Flame,
  Plus,
  Quote,
  Star,
  Utensils,
} from 'lucide-react';
import {
  BRAND,
  GOALS,
  HERO_SLIDES,
  MENU_CATEGORIES,
  WHY_CHOOSE_CARDS,
} from '../data/moyumee';
import { BrushEdge } from '../components/BrushEdge';
import { BoldSeparator, DotSeparator, SectionTitle, VegBadge } from '../components/Ornaments';
import { HimalayanGoalIcon } from '../components/HimalayanIcons';
import { Reveal } from '../components/Reveal';
import { useCart } from '../context/CartContext';

function CardIcon({ name }) {
  if (name === 'flame') return <Flame size={34} className="text-[#ff3300]" strokeWidth={1.4} />;
  if (name === 'award') return <Award size={34} className="text-[#ff3300]" strokeWidth={1.4} />;
  return <Utensils size={34} className="text-[#ff3300]" strokeWidth={1.4} />;
}

export function HomePage() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [prevSlideIdx, setPrevSlideIdx] = useState(null);
  const [direction, setDirection] = useState('next'); // 'next' | 'prev'
  const [isSliding, setIsSliding] = useState(false);
  const isAnimatingRef = useRef(false);
  const touchStartXRef = useRef(null);
  const timerRef = useRef(null);

  const [activeMenuId, setActiveMenuId] = useState(MENU_CATEGORIES[0].id);
  const [activeGoal, setActiveGoal] = useState(1);
  const [flippedCard, setFlippedCard] = useState(null);
  const { addItem, setDrawerOpen } = useCart();

  const triggerSlide = useCallback((targetIdx, dir) => {
    if (isAnimatingRef.current) return;
    setActiveSlide((current) => {
      if (targetIdx === current) return current;
      isAnimatingRef.current = true;
      setPrevSlideIdx(current);
      setDirection(dir);
      setIsSliding(true);
      setTimeout(() => {
        setIsSliding(false);
        setPrevSlideIdx(null);
        isAnimatingRef.current = false;
      }, 980);
      return targetIdx;
    });
  }, []);

  const startAutoSlide = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setActiveSlide((current) => {
        if (isAnimatingRef.current) return current;
        const nextIdx = (current + 1) % HERO_SLIDES.length;
        isAnimatingRef.current = true;
        setPrevSlideIdx(current);
        setDirection('next');
        setIsSliding(true);
        setTimeout(() => {
          setIsSliding(false);
          setPrevSlideIdx(null);
          isAnimatingRef.current = false;
        }, 980);
        return nextIdx;
      });
    }, 5800);
  }, []);

  useEffect(() => {
    startAutoSlide();
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [startAutoSlide]);

  const activeCategory =
    MENU_CATEGORIES.find((c) => c.id === activeMenuId) || MENU_CATEGORIES[0];

  const prevSlide = () => {
    const target = (activeSlide - 1 + HERO_SLIDES.length) % HERO_SLIDES.length;
    triggerSlide(target, 'prev');
    startAutoSlide();
  };

  const nextSlide = () => {
    const target = (activeSlide + 1) % HERO_SLIDES.length;
    triggerSlide(target, 'next');
    startAutoSlide();
  };

  const goToSlide = (idx) => {
    if (idx === activeSlide) return;
    triggerSlide(idx, idx > activeSlide ? 'next' : 'prev');
    startAutoSlide();
  };

  const handleTouchStart = (e) => {
    touchStartXRef.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartXRef.current === null) return;
    const diff = touchStartXRef.current - e.changedTouches[0].clientX;
    touchStartXRef.current = null;
    if (Math.abs(diff) > 45) {
      if (diff > 0) nextSlide();
      else prevSlide();
    }
  };

  const prevGoal = () => setActiveGoal((prev) => (prev - 1 + GOALS.length) % GOALS.length);
  const nextGoal = () => setActiveGoal((prev) => (prev + 1) % GOALS.length);

  const visibleGoals = [
    GOALS[(activeGoal - 1 + GOALS.length) % GOALS.length],
    GOALS[activeGoal],
    GOALS[(activeGoal + 1) % GOALS.length],
  ];

  const scrollToStory = () => {
    const el = document.getElementById('story');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="bg-white">
      {/* SECTION 1: FULL-VIEWPORT PARALLAX OVERLAP HERO CAROUSEL (mahindkar.com Swiper style) */}
      <section
        className="relative h-screen min-h-[640px] max-h-[960px] w-full overflow-hidden bg-[#292929]"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {HERO_SLIDES.map((slide, idx) => {
          const isActive = idx === activeSlide;
          const isLeaving = isSliding && idx === prevSlideIdx;
          if (!isActive && !isLeaving) return null;

          const containerAnim = isSliding
            ? isActive
              ? direction === 'next'
                ? 'hero-in-next z-20 shadow-[-24px_0_64px_rgba(0,0,0,0.65)]'
                : 'hero-in-prev z-20 shadow-[24px_0_64px_rgba(0,0,0,0.65)]'
              : direction === 'next'
              ? 'hero-out-next z-10'
              : 'hero-out-prev z-10'
            : 'z-20';

          const imageAnim = isSliding && isActive
            ? direction === 'next'
              ? 'hero-img-next'
              : 'hero-img-prev'
            : 'hero-ken-burns';

          const textAnim = isSliding && isActive
            ? direction === 'next'
              ? 'hero-text-next'
              : 'hero-text-prev'
            : '';

          return (
            <div
              key={`${slide.id}-${isActive ? 'active' : 'leaving'}`}
              className={`absolute inset-0 w-full h-full overflow-hidden will-change-transform ${containerAnim}`}
            >
              <img
                src={slide.image}
                alt={slide.title}
                draggable={false}
                className={`absolute inset-0 w-full h-full object-cover select-none will-change-transform ${imageAnim}`}
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 z-[1] pointer-events-none"
                style={{
                  background:
                    'radial-gradient(ellipse at center, transparent 32%, rgba(16,14,12,0.45) 75%, rgba(12,11,10,0.82) 100%)',
                }}
              />
              <div
                className={`absolute inset-0 z-[2] transition-opacity duration-700 bg-gradient-to-b from-black/62 via-black/38 to-black/72 ${
                  isLeaving ? 'opacity-90' : 'opacity-100'
                }`}
              />

              {/* Centered Slide Title Block settles smoothly with parallax overlap */}
              <div
                className={`relative z-10 h-full flex flex-col items-center justify-center text-center px-6 pt-16 max-w-4xl mx-auto ${textAnim}`}
              >
                <div className="flex items-center gap-2 mb-4" aria-hidden="true">
                  <span className="w-1 h-1 rounded-full bg-white/70" />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#ff3300]" />
                  <span className="w-1 h-1 rounded-full bg-white/70" />
                </div>

                <p className="font-display italic text-[#ff3300] text-[18px] sm:text-[21px] mb-2 drop-shadow-[0_1px_5px_rgba(0,0,0,0.9)]">
                  {slide.eyebrow}
                </p>
                <h1 className="font-display font-extrabold text-white text-[36px] sm:text-[50px] lg:text-[58px] leading-[1.16] tracking-[0.01em] drop-shadow-sm">
                  {slide.title}
                </h1>

                <BoldSeparator theme="dark" className="my-5" />

                <p className="text-white/90 text-[13.5px] sm:text-[15px] leading-[25px] max-w-xl mb-8">
                  {slide.subtitle}
                </p>

                {slide.ctaType === 'scroll' ? (
                  <button
                    type="button"
                    onClick={scrollToStory}
                    className="mch-btn glass-btn-hero inline-flex items-center gap-4 px-7 py-3.5 font-display text-[14px] cursor-pointer"
                  >
                    <span>{slide.ctaLabel}</span>
                    <span className="mch-btn-icon">
                      <ArrowDown size={15} />
                    </span>
                  </button>
                ) : (
                  <Link
                    to={slide.ctaTarget}
                    className="mch-btn glass-btn-hero inline-flex items-center gap-4 px-7 py-3.5 font-display text-[14px]"
                  >
                    <span>{slide.ctaLabel}</span>
                    <span className="mch-btn-icon">
                      <ArrowRight size={15} />
                    </span>
                  </Link>
                )}
              </div>
            </div>
          );
        })}

        {/* Circular Frosted Glass Prev/Next Arrows */}
        <button
          type="button"
          onClick={prevSlide}
          aria-label="Previous slide"
          className="hidden sm:flex glass-icon-dark absolute left-6 lg:left-10 top-1/2 -translate-y-1/2 z-30 w-11 h-11 items-center justify-center cursor-pointer"
        >
          <ChevronLeft size={18} />
        </button>
        <button
          type="button"
          onClick={nextSlide}
          aria-label="Next slide"
          className="hidden sm:flex glass-icon-dark absolute right-6 lg:left-auto lg:right-10 top-1/2 -translate-y-1/2 z-30 w-11 h-11 items-center justify-center cursor-pointer"
        >
          <ChevronRight size={18} />
        </button>

        {/* Bottom centered pagination dots */}
        <div className="absolute bottom-14 left-1/2 -translate-x-1/2 z-30 flex items-center gap-4">
          {HERO_SLIDES.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              onClick={() => goToSlide(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className={`w-2.5 h-2.5 rounded-full transition-all cursor-pointer ${
                idx === activeSlide
                  ? 'bg-[#ff3300] dot-active-ring scale-110'
                  : 'bg-white/75 hover:bg-white'
              }`}
            />
          ))}
        </div>

        {/* Signature torn warm-paper brush-stroke bottom edge */}
        <BrushEdge position="bottom" color="#faf7f2" />
      </section>

      {/* SECTION 2: OUR STORY ("Wrapped fresh every morning.") */}
      <section id="story" className="relative paper-surface py-20 lg:py-28 overflow-hidden">
        {/* Decorative top-left L-bracket + diagonal hatched pattern */}
        <div
          aria-hidden="true"
          className="hidden md:block absolute top-10 left-8 w-16 h-16 border-t-2 border-l-2 border-[#ff3300]/50 pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="hidden md:block absolute top-6 right-[38%] w-40 h-28 hatched-dec pointer-events-none"
        />

        <div className="max-w-[1224px] w-[92%] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-14 items-center">
          {/* Left Copy Column */}
          <div className="lg:col-span-6">
            <SectionTitle
              eyebrow="Our story"
              title="Few words about us"
              theme="light"
              align="left"
            />
            <p className="mt-6 text-[#323246] font-medium text-[14px] leading-[26px]">
              At Moyumee, we serve authentic Darjeeling-style momos made fresh daily — never
              frozen, always high-quality, and priced just right.
            </p>
            <p className="mt-4 text-[#5e646a] text-[13.5px] leading-[26px]">
              Discover CBD Belapur’s favourite momo spot bringing true Himalayan flavours to your
              plate. We don’t use frozen dough, frozen fillings, or pre-packed momos — every piece
              is handmade fresh each day, giving you the same street-style taste you’d find in the
              hills of Darjeeling and Tibet. From Classic Steamers to Kurkure, Spicy Laphing,
              Sadeko Momo, Tandoor and more — everything is crafted fresh, flavourful, and
              pocket-friendly.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/about"
                className="mch-btn glass-btn-dark inline-flex items-center gap-4 px-7 py-3.5 font-display text-[13.5px]"
              >
                <span>Read More About us</span>
                <span className="mch-btn-icon">
                  <ArrowRight size={15} />
                </span>
              </Link>
              <Link
                to="/menu"
                className="glass-btn-light inline-flex items-center gap-2 px-6 py-3.5 font-display text-[13.5px]"
              >
                Explore Full Menu
              </Link>
            </div>
          </div>

          {/* Right Overlapping 2-Layer Photo Collage + Rotating Diamond Badge */}
          <div className="lg:col-span-6 relative">
            <div className="relative pb-12 pr-6 sm:pr-12">
              <div className="vignette-editorial relative z-10 w-[86%] rounded-2xl shadow-[0_18px_45px_rgba(0,0,0,0.16)] border-4 border-white overflow-hidden">
                <img
                  src="/images/hero-momos.jpg"
                  alt="Freshly steamed Darjeeling momos in bamboo steamer"
                  className="w-full h-[290px] sm:h-[360px] object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>

              {/* Secondary overlapping dish photo */}
              <div className="vignette-editorial absolute -bottom-0 right-0 w-[52%] z-20 rounded-2xl shadow-[0_18px_40px_rgba(0,0,0,0.22)] border-4 border-white overflow-hidden">
                <img
                  src="/images/menu-jhol-momo.jpg"
                  alt="Authentic Tibetan Jhol Momo bowl"
                  className="w-full h-[170px] sm:h-[210px] object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>

              {/* Signature rotating dark diamond badge */}
              <div
                aria-hidden="true"
                className="hidden sm:flex items-center justify-center absolute top-10 -left-6 z-20 w-12 h-12 bg-[#292929] border border-[#ff3300]/60 shadow-lg diamond-badge"
              >
                <span className="w-2.5 h-2.5 bg-[#ff3300] rounded-full" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: 50/50 SPLIT DARK BAND (Quote + Call & Catering Hours Box) */}
      <section className="grid grid-cols-1 lg:grid-cols-2 min-h-[470px]">
        {/* Left 50%: Steamed Momos Background + Mission Quote */}
        <div className="vignette-dark relative flex items-center justify-center text-center px-8 py-20 overflow-hidden bg-[#1e1e1e]">
          <img
            src="/images/menu-chicken-momo.jpg"
            alt="Moyumee steamed Himalayan momos"
            className="absolute inset-0 w-full h-full object-cover opacity-55"
          />
          <div className="absolute inset-0 bg-black/52 z-[1]" />
          <div className="relative z-10 max-w-lg mx-auto">
            <div className="w-12 h-12 mx-auto mb-6 border border-[#ff3300] flex items-center justify-center text-[#ff3300]">
              <Quote size={20} />
            </div>
            <blockquote className="font-display italic text-white text-[20px] sm:text-[23px] leading-[1.6]">
              “We don’t use frozen dough, frozen fillings, or pre-packed momos. Every momo is
              handmade fresh each day for authentic Darjeeling flavour.”
            </blockquote>
            <p className="font-display text-[#e3c192] text-[18px] mt-6">
              {BRAND.name} — {BRAND.addressShort}
            </p>
            <p className="text-white/80 text-[11px] uppercase tracking-[0.22em] mt-1.5">
              {BRAND.tagline}
            </p>
          </div>
        </div>

        {/* Right 50%: #292929 Panel with dotted inner border + Big Phone Box */}
        <div className="bg-[#292929] flex items-center justify-center p-8 sm:p-14">
          <div className="w-full max-w-lg border border-dashed border-white/15 bg-white/[0.02] px-6 sm:px-10 py-14 text-center">
            <DotSeparator color="accent" className="mb-6" />
            <p className="font-display italic text-[#ff3300] text-[18px]">
              {BRAND.cateringHeadline}
            </p>
            <h3 className="font-display font-bold text-white text-[24px] sm:text-[28px] mt-2">
              {BRAND.cateringTagline}
            </h3>
            <p className="text-white/65 text-[12.5px] mt-3 tracking-wide">
              {BRAND.addressShort} • {BRAND.hoursNote}
            </p>

            <BoldSeparator theme="dark" className="my-7" />

            <a
              href={BRAND.phoneHref}
              className="glass-btn-hero inline-block px-8 py-3.5 font-display font-bold text-[22px] sm:text-[26px] tracking-[0.04em]"
            >
              {BRAND.phoneDisplay}
            </a>

            <div className="mt-6">
              <a
                href={BRAND.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="font-display italic text-white/75 hover:text-[#ff3300] text-[13.5px] border-b border-dotted border-white/40 hover:border-[#ff3300] pb-0.5 transition-colors"
              >
                Or order instantly on WhatsApp →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: WHY PEOPLE CHOOSE US (3D Flip Cards) */}
      <section className="paper-surface py-20 lg:py-28">
        <div className="max-w-[1224px] w-[92%] mx-auto">
          <Reveal>
            <SectionTitle
              eyebrow="Why Belapur comes back"
              title="Wrapped fresh every morning."
              theme="light"
              className="mb-14"
            />
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {WHY_CHOOSE_CARDS.map((card) => {
              const isFlipped = flippedCard === card.index;
              return (
                <div
                  key={card.index}
                  className={`flip-card h-[360px] sm:h-[390px] cursor-pointer ${
                    isFlipped ? 'is-flipped' : ''
                  }`}
                  onClick={() => setFlippedCard(isFlipped ? null : card.index)}
                >
                  <div className="flip-card-inner">
                    {/* Front Face */}
                    <div className="flip-card-face vignette-dark rounded-2xl overflow-hidden bg-[#292929] shadow-[0_16px_38px_rgba(0,0,0,0.12)]">
                      <img
                        src={card.image}
                        alt={card.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-black/48 z-[1]" />

                      {/* Signature dotted corner L-brackets */}
                      <span
                        aria-hidden="true"
                        className="absolute top-6 left-6 w-12 h-12 border-t border-l border-dotted border-white/45"
                      />
                      <span
                        aria-hidden="true"
                        className="absolute bottom-6 right-6 w-12 h-12 border-b border-r border-dotted border-white/45"
                      />

                      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-8">
                        <h3 className="font-display font-bold text-white text-[22px] sm:text-[24px] leading-[1.3]">
                          {card.title}
                        </h3>
                        <span className="w-10 h-[2px] bg-[#ff3300] my-4" />
                        <p className="text-white/90 text-[11px] font-semibold uppercase tracking-[0.14em]">
                          {card.subtitle}
                        </p>
                      </div>

                      <span className="absolute bottom-8 right-9 font-display text-white/85 text-[18px] font-semibold z-10">
                        {card.index}
                      </span>
                    </div>

                    {/* Back Face (#292929 dark with #FF3300 icon) */}
                    <div className="flip-card-face flip-card-back rounded-2xl bg-[#292929] border border-white/10 p-8 flex flex-col items-center justify-center text-center shadow-[0_16px_38px_rgba(0,0,0,0.2)]">
                      <span
                        aria-hidden="true"
                        className="absolute top-6 left-6 w-12 h-12 border-t border-l border-dotted border-[#ff3300]/50"
                      />
                      <span
                        aria-hidden="true"
                        className="absolute bottom-6 right-6 w-12 h-12 border-b border-r border-dotted border-[#ff3300]/50"
                      />
                      <div className="mb-5">
                        <CardIcon name={card.icon} />
                      </div>
                      <h3 className="font-display font-bold text-white text-[20px] mb-3">
                        {card.title}
                      </h3>
                      <p className="text-white/80 text-[13.5px] leading-[24px] max-w-[270px]">
                        {card.description}
                      </p>
                      <span className="mt-6 font-display italic text-[#ff3300] text-[13px]">
                        {BRAND.tagline}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          <p className="text-center text-[11.5px] text-[#5e646a]/80 mt-5 md:hidden">
            Tap any card to flip and read more.
          </p>
        </div>
      </section>

      {/* SECTION 5: INTERACTIVE TABBED SPECIALTIES MENU (Dark band + top/bottom brush edges) */}
      <section className="relative bg-[#292929] py-28 lg:py-32 overflow-hidden">
        {/* Background moody food photo */}
        <img
          src={activeCategory.image}
          alt={activeCategory.name}
          className="absolute inset-0 w-full h-full object-cover opacity-20 transition-all duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1e1e1e]/90 via-[#1f1f1f]/82 to-[#1e1e1e]/92" />

        <BrushEdge position="top" color="#faf7f2" />

        <div className="relative z-10 max-w-[1224px] w-[92%] mx-auto">
          <SectionTitle
            eyebrow="Special menu offers."
            title="Enjoy Moyumee’s Specialties"
            theme="dark"
            size="xl"
            className="mb-14"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Vertical Category Tabs with #FF3300 active triangle indicator */}
            <div className="lg:col-span-4 lg:border-r lg:border-white/20 lg:pr-8">
              <div className="flex flex-col">
                {MENU_CATEGORIES.map((cat) => {
                  const isActive = cat.id === activeCategory.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setActiveMenuId(cat.id)}
                      className={`group relative flex items-center justify-between text-left py-4 border-b border-white/10 transition-colors cursor-pointer ${
                        isActive ? 'text-[#ff3300]' : 'text-white/85 hover:text-[#ff3300]'
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <span className="font-display italic text-[#ff3300] text-[15px] w-7">
                          {cat.num}
                        </span>
                        <span className="font-display font-bold text-[18px]">{cat.name}</span>
                      </span>
                      {cat.group === 'special' && (
                        <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 bg-[#ff3300]/15 text-[#ff3300] border border-[#ff3300]/40">
                          Special
                        </span>
                      )}
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="hidden lg:block absolute -right-[39px] top-1/2 -translate-y-1/2 w-0 h-0 border-y-[7px] border-y-transparent border-r-[7px] border-r-[#ff3300]"
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              <Link
                to="/menu"
                className="mch-btn glass-btn-hero mt-8 inline-flex items-center gap-4 px-7 py-3.5 font-display text-[13.5px]"
              >
                <span>View Full Menu</span>
                <span className="mch-btn-icon">
                  <ArrowRight size={15} />
                </span>
              </Link>
            </div>

            {/* Right Active Category Items with Custom Dish Photos */}
            <div key={activeCategory.id} className="lg:col-span-8 animate-fade-up">
              {/* Featured category dish strip with 4-side vignette merging into dark band */}
              <div className="vignette-merge-dark relative h-[185px] sm:h-[215px] rounded-2xl overflow-hidden mb-7 shadow-[0_16px_38px_rgba(0,0,0,0.35)]">
                <img
                  src={activeCategory.image}
                  alt={activeCategory.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 z-10 bg-gradient-to-r from-black/78 via-black/42 to-transparent flex flex-col justify-center px-6 sm:px-8">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-display italic text-[#ff3300] text-[15px]">
                      {activeCategory.badge}
                    </span>
                    {activeCategory.spiceLevel && (
                      <span className="inline-flex items-center gap-0.5 text-[#ff3300]">
                        {Array.from({ length: activeCategory.spiceLevel }).map((_, i) => (
                          <Flame key={i} size={13} fill="#ff3300" />
                        ))}
                      </span>
                    )}
                  </div>
                  <h3 className="font-display font-bold text-white text-[24px] sm:text-[28px]">
                    {activeCategory.name}
                  </h3>
                  <p className="text-white/80 text-[12.5px] max-w-md mt-1 leading-[20px]">
                    {activeCategory.tagline}
                  </p>
                </div>
              </div>

              {/* Itemized Print-Menu Rows with Dotted Leaders & Quick Add */}
              <div className="space-y-5">
                {activeCategory.items.map((item, idx) => {
                  const defaultVariant =
                    activeCategory.pricingType === 'half-full'
                      ? 'Half'
                      : item.note || (item.type === 'addon' ? 'Add-On' : 'Plate');
                  const defaultPrice =
                    activeCategory.pricingType === 'half-full'
                      ? item.half
                      : item.price ?? 10;
                  return (
                    <div
                      key={item.name}
                      className="flex items-start gap-4 pb-5 border-b border-white/10"
                    >
                      {/* Custom Dish Thumbnail with soft vignette */}
                      <div className="vignette-merge-dark w-16 h-16 sm:w-[76px] sm:h-[76px] rounded-xl shrink-0 overflow-hidden shadow-[0_8px_18px_rgba(0,0,0,0.3)]">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-baseline gap-1">
                          <div className="flex items-center gap-2 min-w-0 shrink-0">
                            <span className="font-display italic text-[#ff3300] text-[14px] tabular-nums">
                              0{idx + 1}.
                            </span>
                            <VegBadge type={item.type} />
                            <h4 className="font-display font-bold text-white text-[15.5px] sm:text-[17px]">
                              {item.name}
                            </h4>
                          </div>
                          <span className="hidden sm:block menu-dotted-leader" aria-hidden="true" />
                          <div className="ml-auto sm:ml-0 font-display font-bold text-[#ff3300] text-[14.5px] sm:text-[16px] whitespace-nowrap tabular-nums">
                            {activeCategory.pricingType === 'half-full' ? (
                              <span>
                                <span className="text-white/55 font-sans text-[11px] font-normal mr-1">
                                  H
                                </span>
                                ₹{item.half}
                                <span className="text-white/30 mx-1.5">/</span>
                                <span className="text-white/55 font-sans text-[11px] font-normal mr-1">
                                  F
                                </span>
                                ₹{item.full}
                              </span>
                            ) : item.priceLabel ? (
                              <span>{item.priceLabel}</span>
                            ) : (
                              <span>
                                ₹{item.price}
                                {item.note && (
                                  <span className="text-white/55 font-sans text-[11px] font-normal ml-1.5">
                                    ({item.note})
                                  </span>
                                )}
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="mt-1.5 flex flex-col sm:flex-row sm:items-end justify-between gap-2.5">
                          <p className="text-white/68 text-[12.5px] leading-[20px] flex-1">
                            {item.desc}
                          </p>
                          <button
                            type="button"
                            onClick={() => {
                              addItem({
                                id: `${activeCategory.id}:${item.name}:${defaultVariant}`,
                                name: item.name,
                                variant: defaultVariant,
                                price: defaultPrice,
                                image: item.image,
                                type: item.type,
                              });
                              setDrawerOpen(true);
                            }}
                            className="glass-btn-hero self-start sm:self-end shrink-0 inline-flex items-center gap-1.5 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.06em] cursor-pointer"
                          >
                            <Plus size={12} />
                            <span>
                              Add {activeCategory.pricingType === 'half-full' ? `H ₹${item.half}` : `₹${defaultPrice}`}
                            </span>
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-7 flex items-center justify-between flex-wrap gap-4">
                <a
                  href={BRAND.phoneHref}
                  className="text-white/80 text-[12.5px] hover:text-[#ff3300] transition-colors"
                >
                  Order Fresh: <strong className="text-white">{BRAND.phoneDisplay}</strong>
                </a>
                <Link
                  to="/menu"
                  className="inline-flex items-center gap-2 font-display italic text-[#ff3300] text-[14px] border-b border-dotted border-[#ff3300] pb-0.5 hover:text-white hover:border-white transition-colors"
                >
                  <span>Explore Full Menu</span>
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        </div>

        <BrushEdge position="bottom" color="#f4efe6" />
      </section>

      {/* SECTION 6: OUR PROMISE & GOALS CAROUSEL */}
      <section className="paper-warm py-20 lg:py-28 overflow-hidden">
        <div className="max-w-[1224px] w-[92%] mx-auto">
          <Reveal>
            <SectionTitle
              eyebrow="What defines Moyumee"
              title="Our Promise & Goals"
              theme="light"
              className="mb-16"
            />
          </Reveal>

          <div className="relative">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
              {visibleGoals.map((goal, idx) => {
                const isCenter = idx === 1;
                return (
                  <div
                    key={goal.index}
                    className={`relative rounded-2xl bg-[#fffdfb] transition-all duration-500 px-8 pt-16 pb-12 text-center ${
                      isCenter
                        ? 'shadow-[0_18px_46px_rgba(34,24,16,0.09)] ring-1 ring-black/[0.045] scale-100 opacity-100 z-10'
                        : 'hidden md:block shadow-[0_10px_28px_rgba(34,24,16,0.045)] ring-1 ring-black/[0.03] scale-[0.92] opacity-75'
                    }`}
                  >
                    {/* Top overlapping circular badge with custom Himalayan line icon */}
                    <div className="w-[82px] h-[82px] rounded-full bg-[#292929] border-[6px] border-[#fffdfb] shadow-md absolute -top-[41px] left-1/2 -translate-x-1/2 flex items-center justify-center text-[#ff3300]">
                      <HimalayanGoalIcon index={goal.index} className="w-7 h-7" />
                    </div>

                    {/* Top-left & bottom-right quote marks */}
                    <Quote
                      size={28}
                      className="text-[#ff3300]/25 absolute top-5 left-5"
                    />
                    <Quote
                      size={28}
                      className="text-[#ff3300]/25 absolute bottom-5 right-5 rotate-180"
                    />

                    {/* 5 #FF3300 stars */}
                    <div className="flex items-center justify-center gap-1 mb-3 text-[#ff3300]">
                      {Array.from({ length: 5 }).map((_, s) => (
                        <Star key={s} size={13} fill="#ff3300" />
                      ))}
                    </div>

                    <h3 className="font-display font-bold text-[#323246] text-[19px]">
                      {goal.title}
                    </h3>
                    <p className="text-[11px] uppercase tracking-[0.12em] text-[#ff3300] font-semibold mt-1 mb-4">
                      {goal.badge}
                    </p>

                    <p className="font-display italic text-[#5e646a] text-[14.5px] leading-[26px]">
                      “{goal.quote}”
                    </p>

                    <span className="absolute bottom-5 left-6 font-display font-bold text-[#ff3300] text-[15px]">
                      {goal.index}
                    </span>

                    <DotSeparator color="muted" count={3} className="mt-6" />
                  </div>
                );
              })}
            </div>

            {/* Carousel Controls */}
            <div className="flex items-center justify-center gap-5 mt-12">
              <button
                type="button"
                onClick={prevGoal}
                aria-label="Previous promise"
                className="glass-icon-dark w-10 h-10 flex items-center justify-center cursor-pointer"
              >
                <ChevronLeft size={17} />
              </button>

              <div className="flex items-center gap-3.5">
                {GOALS.map((g, i) => (
                  <button
                    key={g.index}
                    type="button"
                    onClick={() => setActiveGoal(i)}
                    aria-label={`View promise ${i + 1}`}
                    className={`w-2.5 h-2.5 rounded-full transition-all cursor-pointer ${
                      i === activeGoal
                        ? 'bg-[#ff3300] dot-active-ring-dark'
                        : 'bg-[#cccccc] hover:bg-[#ff3300]/60'
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={nextGoal}
                aria-label="Next promise"
                className="glass-icon-dark w-10 h-10 flex items-center justify-center cursor-pointer"
              >
                <ChevronRight size={17} />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
