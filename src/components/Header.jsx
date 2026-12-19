import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { BRAND, NAV_LINKS } from '../data/moyumee';
import { BrandLogo } from './BrandLogo';
import { useCart } from '../context/CartContext';

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const { totalCount, setDrawerOpen } = useCart();

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? Math.min(100, Math.max(0, (y / docHeight) * 100)) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [location.pathname]);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 pointer-events-none">
      {/* Ultra-thin scroll progress hairline (restrained micro-polish) */}
      <div
        aria-hidden="true"
        className="h-[2px] w-full bg-transparent pointer-events-none"
      >
        <div
          className="h-full bg-[#ff3300] transition-[width] duration-75 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Top transparent utility bar */}
      <div
        className={`hidden sm:block transition-all duration-300 ${
          scrolled ? 'opacity-0 -translate-y-full h-0 overflow-hidden' : 'opacity-100 h-11'
        }`}
      >
        <div className="max-w-[1224px] w-[92%] mx-auto h-full flex items-center justify-between text-[11px] font-medium tracking-[0.04em] pointer-events-auto">
          <div className="text-white/95 drop-shadow-[0_1px_2px_rgba(0,0,0,0.65)]">
            Welcome to <span className="text-[#ff3300] font-semibold">{BRAND.name}</span> —{' '}
            <span className="font-display italic text-white/90">{BRAND.tagline}</span>
          </div>
          <div className="flex items-center gap-6 drop-shadow-[0_1px_2px_rgba(0,0,0,0.65)]">
            <a href={BRAND.phoneHref} className="text-white hover:text-[#ff3300] transition-colors">
              <span className="text-[#ff3300] font-semibold mr-1">Call now:</span>
              {BRAND.phoneDisplay}
            </a>
            <a
              href={BRAND.emailHref}
              className="hidden md:inline text-white hover:text-[#ff3300] transition-colors"
            >
              <span className="text-[#ff3300] font-semibold mr-1">Write:</span>
              {BRAND.email}
            </a>
          </div>
        </div>
      </div>

      {/* Main white floating navbar */}
      <div
        className={`transition-all duration-300 pointer-events-auto ${
          scrolled ? 'w-full' : 'max-w-[1224px] w-[92%] mx-auto max-sm:w-full'
        }`}
      >
        <div
          className={`bg-white/95 backdrop-blur-md h-[70px] flex items-center justify-between px-4 sm:px-7 border-b border-x border-[#ebe6dc] transition-shadow duration-300 ${
            scrolled ? 'shadow-[0_8px_24px_rgba(0,0,0,0.1)] border-x-0' : ''
          }`}
        >
          <div
            className={`${
              scrolled ? 'max-w-[1224px] w-[92%] mx-auto' : 'w-full'
            } flex items-center justify-between gap-4`}
          >
            <Link to="/" className="shrink-0" aria-label="Moyumee Home">
              <BrandLogo variant="dark" />
            </Link>

            {/* Desktop navigation */}
            <nav
              className="hidden lg:flex items-center gap-6 xl:gap-7"
              aria-label="Primary Navigation"
            >
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  end={link.path === '/'}
                  className={({ isActive }) =>
                    `text-[12px] font-semibold uppercase tracking-[0.06em] transition-colors duration-200 whitespace-nowrap ${
                      isActive ? 'text-[#ff3300]' : 'text-[#222222] hover:text-[#ff3300]'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}

              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                aria-label="Open order bag"
                className={`relative inline-flex items-center gap-2 px-3.5 py-2 text-[11.5px] font-semibold uppercase tracking-[0.05em] cursor-pointer ${
                  totalCount > 0 ? 'glass-btn-accent' : 'glass-btn-light'
                }`}
              >
                <ShoppingBag size={14} />
                <span className="tabular-nums">{totalCount > 0 ? `Order (${totalCount})` : 'Order'}</span>
              </button>
            </nav>

            {/* Mobile bag + hamburger */}
            <div className="lg:hidden flex items-center -mr-4 sm:-mr-7">
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                aria-label="Open order bag"
                className="relative w-[56px] h-[70px] flex items-center justify-center text-[#292929] hover:text-[#ff3300] transition-colors cursor-pointer"
              >
                <ShoppingBag size={20} />
                {totalCount > 0 && (
                  <span className="absolute top-4 right-2.5 min-w-[17px] h-[17px] px-1 rounded-full bg-[#ff3300] text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
                    {totalCount}
                  </span>
                )}
              </button>
              <button
                type="button"
                onClick={() => setMobileOpen((v) => !v)}
                aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={mobileOpen}
                className="w-[64px] h-[70px] border-l border-[#ebe6dc] flex items-center justify-center text-[#292929] hover:text-[#ff3300] transition-colors cursor-pointer"
              >
                {mobileOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile dropdown drawer */}
        {mobileOpen && (
          <div className="lg:hidden bg-[#292929] border-t border-white/10 shadow-2xl animate-fade-up">
            <nav className="flex flex-col py-3" aria-label="Mobile Navigation">
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  end={link.path === '/'}
                  className={({ isActive }) =>
                    `px-6 py-3.5 text-[12px] font-semibold uppercase tracking-[0.08em] border-b border-white/5 transition-colors ${
                      isActive ? 'text-[#ff3300] bg-white/[0.03]' : 'text-white hover:text-[#ff3300]'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
              <div className="px-6 py-4 flex flex-col gap-2 text-[12px] text-white/80">
                <a href={BRAND.phoneHref} className="hover:text-[#ff3300]">
                  <span className="text-[#ff3300] font-semibold">Call:</span> {BRAND.phoneDisplay}
                </a>
                <a href={BRAND.emailHref} className="hover:text-[#ff3300]">
                  <span className="text-[#ff3300] font-semibold">Write:</span> {BRAND.email}
                </a>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
