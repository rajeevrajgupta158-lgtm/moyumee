import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp, Instagram, Mail, MapPin, Phone, MessageCircle } from 'lucide-react';
import { BRAND, NAV_LINKS } from '../data/moyumee';
import { BrandLogo } from './BrandLogo';

export function Footer({ onHeightChange }) {
  const footerRef = useRef(null);

  useEffect(() => {
    const updateHeight = () => {
      if (footerRef.current && onHeightChange) {
        onHeightChange(footerRef.current.offsetHeight);
      }
    };
    updateHeight();
    window.addEventListener('resize', updateHeight);
    return () => window.removeEventListener('resize', updateHeight);
  }, [onHeightChange]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer ref={footerRef} className="curtain-footer bg-[#292929] text-white">
      <div className="max-w-[1224px] w-[92%] mx-auto pt-12 pb-10">
        {/* Top strip: logo + Follow us joined square icons */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-8 border-b border-white/10">
          <Link to="/" aria-label="Moyumee Home">
            <BrandLogo variant="light" />
          </Link>

          <div className="flex items-center gap-4">
            <span className="font-display italic text-white/75 text-[14px]">Follow us :</span>
            <div className="inline-flex items-center gap-2.5">
              <a
                href={BRAND.instagramHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="glass-icon-dark w-9 h-9 flex items-center justify-center"
              >
                <Instagram size={15} />
              </a>
              <a
                href={BRAND.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="glass-icon-dark w-9 h-9 flex items-center justify-center"
              >
                <MessageCircle size={15} />
              </a>
              <a
                href={BRAND.phoneHref}
                aria-label="Call Moyumee"
                className="glass-icon-dark w-9 h-9 flex items-center justify-center"
              >
                <Phone size={15} />
              </a>
              <a
                href={BRAND.mapsQueryUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Google Maps Location"
                className="glass-icon-dark w-9 h-9 flex items-center justify-center"
              >
                <MapPin size={15} />
              </a>
            </div>
          </div>
        </div>

        {/* 3-Column Widget Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pt-10">
          {/* Column 1: About */}
          <div>
            <h3 className="font-display text-[#ff3300] text-[19px] font-semibold mb-4">
              About us
            </h3>
            <p className="text-white/75 text-[13px] leading-[24px] mb-4">
              At Moyumee, we serve authentic Darjeeling-style momos made fresh daily — never
              frozen, always high-quality, and pocket-friendly. From Classic Steamers to Kurkure,
              Spicy Laphing, Sadeko Momo, Tandoor and party catering.
            </p>
            <Link
              to="/about"
              className="inline-block font-display italic text-[#ff3300] text-[14px] border-b border-dotted border-[#ff3300]/70 hover:text-white hover:border-white transition-colors"
            >
              Read more
            </Link>
          </div>

          {/* Column 2: Contact Info */}
          <div>
            <h3 className="font-display text-[#ff3300] text-[19px] font-semibold mb-4">
              Contact info
            </h3>
            <ul className="space-y-2.5 text-[13px] text-white/80">
              <li className="flex items-start gap-2.5">
                <Phone size={14} className="text-[#ff3300] mt-1 shrink-0" />
                <span>
                  <span className="text-white/50 mr-1">Call :</span>
                  <a href={BRAND.phoneHref} className="hover:text-[#ff3300] transition-colors">
                    {BRAND.phoneDisplay}
                  </a>
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail size={14} className="text-[#ff3300] mt-1 shrink-0" />
                <span>
                  <span className="text-white/50 mr-1">Write :</span>
                  <a href={BRAND.emailHref} className="hover:text-[#ff3300] transition-colors">
                    {BRAND.email}
                  </a>
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin size={14} className="text-[#ff3300] mt-1 shrink-0" />
                <span>
                  <span className="text-white/50 mr-1">Find us :</span>
                  {BRAND.addressFull}.
                </span>
              </li>
            </ul>
            <Link
              to="/contact"
              className="inline-block mt-4 font-display italic text-[#ff3300] text-[14px] border-b border-dotted border-[#ff3300]/70 hover:text-white hover:border-white transition-colors"
            >
              Get in Touch
            </Link>
          </div>

          {/* Column 3: Quick Links */}
          <div>
            <h3 className="font-display text-[#ff3300] text-[19px] font-semibold mb-4">
              Quick Links
            </h3>
            <ul className="grid grid-cols-2 gap-y-2.5 gap-x-4 text-[13px]">
              {NAV_LINKS.filter((l) => l.path !== '/').map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-white/75 hover:text-[#ff3300] transition-colors capitalize"
                  >
                    {link.label.toLowerCase()}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href={BRAND.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/75 hover:text-[#ff3300] transition-colors"
                >
                  Order on WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar (#222222, 76px) */}
      <div className="bg-[#222222] border-t border-white/5">
        <div className="max-w-[1224px] w-[92%] mx-auto min-h-[76px] py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-[12px] text-white/60 text-center sm:text-left">
            © {BRAND.name} {BRAND.copyrightYear}. All rights reserved.{' '}
            <span className="text-white/40">| {BRAND.tagline} — CBD Belapur</span>
          </p>
          <button
            type="button"
            onClick={scrollToTop}
            className="group inline-flex items-center gap-2 font-display text-[#ff3300] text-[14px] hover:text-white transition-colors cursor-pointer"
          >
            <span>Back To Top</span>
            <ArrowUp
              size={15}
              className="transition-transform duration-300 group-hover:-translate-y-1"
            />
          </button>
        </div>
      </div>
    </footer>
  );
}
