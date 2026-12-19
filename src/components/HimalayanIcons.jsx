import React from 'react';

/**
 * Custom minimal single-stroke Himalayan line icons (replaces generic Sparkles icons).
 */
export function SteamerIcon({ className = 'w-6 h-6', strokeWidth = 1.5 }) {
  return (
    <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
      <path d="M9.5 6C9.5 4.2 10.5 3.6 10.5 2.4M14 5.8C14 4 15 3.4 15 2.2M18.5 6C18.5 4.2 19.5 3.6 19.5 2.4" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" />
      <rect x="4" y="10" width="20" height="6" rx="2" stroke="currentColor" strokeWidth={strokeWidth} />
      <rect x="4" y="16" width="20" height="6" rx="2" stroke="currentColor" strokeWidth={strokeWidth} />
      <path d="M7.5 10C8.8 7.6 11.2 6.8 14 6.8C16.8 6.8 19.2 7.6 20.5 10" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" />
      <path d="M6 22L5 24.5M22 22L23 24.5" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" />
    </svg>
  );
}

export function JholBowlIcon({ className = 'w-6 h-6', strokeWidth = 1.5 }) {
  return (
    <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
      <path d="M4 13H24C24 19 19.8 23 14 23C8.2 23 4 19 4 13Z" stroke="currentColor" strokeWidth={strokeWidth} strokeLinejoin="round" />
      <path d="M10 23L9 25.2H19L18 23" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M9.5 13C9.5 10.6 11.2 9.5 12.6 9.5C13.6 9.5 14 10.1 14 10.8C14 10.1 14.4 9.5 15.4 9.5C16.8 9.5 18.5 10.6 18.5 13" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" />
      <path d="M10 6.5C10 5.3 10.7 4.7 10.7 3.8M14.5 6C14.5 4.8 15.2 4.2 15.2 3.3" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" />
    </svg>
  );
}

export function ChiliIcon({ className = 'w-6 h-6', strokeWidth = 1.5 }) {
  return (
    <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
      <path d="M19 6C20.2 4 21.8 3.2 23.4 3.4" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" />
      <path d="M17.4 7.8C15.5 6.8 12.4 8.2 9.2 12C5.8 16 4.8 20.8 5.2 23.4C7.8 23.6 12.8 22.2 16.5 18.4C19.8 15 21 11.2 19.6 9.2C18.9 8.4 18.2 8.2 17.4 7.8Z" stroke="currentColor" strokeWidth={strokeWidth} strokeLinejoin="round" />
      <path d="M10 15.5C11.5 14 13 13 14.5 12.5" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" opacity="0.65" />
    </svg>
  );
}

export function ChopstickMomoIcon({ className = 'w-6 h-6', strokeWidth = 1.5 }) {
  return (
    <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
      <path d="M4 22L24 9" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" />
      <path d="M6 25L24.5 13" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" />
      <path d="M8.5 14.5C8.5 10.6 11 8.5 14 8C17 8.5 19.5 10.6 19.5 14.5C19.5 16.6 17.2 17.8 14 17.8C10.8 17.8 8.5 16.6 8.5 14.5Z" fill="#292929" stroke="currentColor" strokeWidth={strokeWidth} strokeLinejoin="round" />
      <path d="M12.2 8.8C12.8 10.2 13.4 11 14 11C14.6 11 15.2 10.2 15.8 8.8" stroke="currentColor" strokeWidth={1.3} strokeLinecap="round" />
    </svg>
  );
}

export function HimalayanGoalIcon({ index, className = 'w-6 h-6' }) {
  if (index === '02.') return <ChiliIcon className={className} />;
  if (index === '03.') return <JholBowlIcon className={className} />;
  if (index === '04.') return <SteamerIcon className={className} />;
  if (index === '05.') return <ChopstickMomoIcon className={className} />;
  return <SteamerIcon className={className} />;
}
