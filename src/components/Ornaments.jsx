import React from 'react';

export function DotSeparator({ color = 'accent', align = 'center', count = 6, className = '' }) {
  const dotColor =
    color === 'white' ? 'bg-white/70' : color === 'muted' ? 'bg-[#cccccc]' : 'bg-[#ff3300]';
  const alignClass = align === 'left' ? 'justify-start' : 'justify-center';

  return (
    <div className={`flex items-center gap-[5px] ${alignClass} ${className}`} aria-hidden="true">
      {Array.from({ length: count }).map((_, i) => (
        <span key={i} className={`w-[3px] h-[3px] rounded-full ${dotColor}`} />
      ))}
    </div>
  );
}

export function BoldSeparator({ theme = 'dark', className = '' }) {
  const dotClass = theme === 'dark' ? 'bg-white' : 'bg-[#292929]';
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
      <span className="h-px w-10 bg-[#ff3300]" />
      <span className={`w-[5px] h-[5px] rounded-full ${dotClass}`} />
      <span className="h-px w-10 bg-[#ff3300]" />
    </div>
  );
}

export function SectionTitle({
  eyebrow,
  title,
  theme = 'light',
  align = 'center',
  size = 'lg',
  className = '',
}) {
  const isDark = theme === 'dark';
  const alignClass = align === 'left' ? 'text-left' : 'text-center';
  const headingSize =
    size === 'xl'
      ? 'text-[30px] sm:text-[38px] leading-[1.2]'
      : 'text-[26px] sm:text-[32px] leading-[1.25]';

  return (
    <div className={`${alignClass} ${className}`}>
      {eyebrow && (
        <p className="font-display italic text-[#ff3300] text-[17px] sm:text-[18px] mb-2">
          {eyebrow}
        </p>
      )}
      <h2
        className={`font-display font-extrabold ${headingSize} ${
          isDark ? 'text-white' : 'text-[#323246]'
        }`}
      >
        {title}
      </h2>
      <DotSeparator
        align={align}
        color={isDark ? 'accent' : 'muted'}
        className="mt-5"
      />
    </div>
  );
}

export function VegBadge({ type = 'veg' }) {
  if (type === 'addon') {
    return (
      <span className="inline-flex items-center px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider border border-white/40 text-white/90">
        Add-On
      </span>
    );
  }
  const isVeg = type === 'veg';
  return (
    <span
      title={isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
      className={`inline-flex items-center justify-center w-[14px] h-[14px] border ${
        isVeg ? 'border-[#1f9d55]' : 'border-[#e3342f]'
      } shrink-0 bg-white`}
    >
      <span
        className={`w-[6px] h-[6px] rounded-full ${isVeg ? 'bg-[#1f9d55]' : 'bg-[#e3342f]'}`}
      />
    </span>
  );
}
