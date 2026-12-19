import React from 'react';
import { BrushEdge } from './BrushEdge';
import { BoldSeparator } from './Ornaments';

export function PageHero({ eyebrow, title, subtitle, image, bottomColor = '#ffffff' }) {
  return (
    <section className="vignette-dark relative h-[430px] sm:h-[480px] flex items-center justify-center overflow-hidden bg-[#292929]">
      <img
        src={image}
        alt={title}
        className="absolute inset-0 w-full h-full object-cover opacity-80"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/68 via-black/48 to-black/75 z-[1]" />
      <div className="relative z-10 text-center px-6 pt-16 max-w-3xl mx-auto">
        {eyebrow && (
          <p className="font-display italic text-[#ff3300] text-[17px] sm:text-[18px] mb-2">
            {eyebrow}
          </p>
        )}
        <h1 className="font-display font-extrabold text-white text-[34px] sm:text-[46px] leading-[1.18]">
          {title}
        </h1>
        <BoldSeparator theme="dark" className="my-5" />
        {subtitle && (
          <p className="text-white/85 text-[14px] sm:text-[15px] leading-[26px] max-w-xl mx-auto">
            {subtitle}
          </p>
        )}
      </div>
      <BrushEdge position="bottom" color={bottomColor} />
    </section>
  );
}
