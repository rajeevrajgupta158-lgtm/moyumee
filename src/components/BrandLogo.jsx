import React from 'react';

/**
 * Recreates Moyumee's signature M[momo+chopsticks]YUMEE wordmark as a crisp vector SVG
 * matching the client's original branding (winking pleated momo held by diagonal chopsticks).
 */
export function BrandLogo({ variant = 'dark', size = 'md', showTagline = true }) {
  const isLight = variant === 'light';
  const textColor = isLight ? '#FFFFFF' : '#111111';
  const momoStroke = isLight ? '#F5EFE6' : '#3A2A20';
  const momoFill = isLight ? '#FFF8EE' : '#FAF3E3';
  const momoShade = isLight ? '#EADBC2' : '#EBDDC6';
  const faceColor = '#2F2118';
  const chopstickColor = '#A47148';
  const chopstickShade = '#7D5130';

  const svgHeight = size === 'lg' ? 'h-16 sm:h-20' : 'h-11 sm:h-12';

  return (
    <span className="inline-flex flex-col items-start select-none leading-none">
      <svg
        viewBox="0 0 262 76"
        className={`${svgHeight} w-auto block`}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Moyumee"
      >
        {/* Letter M (clean geometric light sans matching Moyumee original) */}
        <text
          x="2"
          y="46"
          fill={textColor}
          fontFamily="Poppins, sans-serif"
          fontWeight="300"
          fontSize="40"
          letterSpacing="2"
        >
          M
        </text>

        {/* Signature Winking Momo held diagonally by chopsticks (replacing 'O') */}
        <g transform="translate(36, 4)">
          {/* Back chopstick */}
          <path
            d="M27 32 L54 57"
            stroke={chopstickShade}
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <path
            d="M3 12 L27 32"
            stroke={chopstickShade}
            strokeWidth="2.4"
            strokeLinecap="round"
          />

          {/* Dumpling pleated silhouette */}
          <path
            d="M26 7 C23.5 7 21.6 8.3 20.5 9.8 C19.4 8.3 17.6 7.8 15.8 9 C14.5 9.9 13.7 11.4 13.4 12.8 C8.8 15.2 4.8 20.2 4.8 26.2 C4.8 34.4 14.3 39.2 26 39.2 C37.7 39.2 47.2 34.4 47.2 26.2 C47.2 20.2 43.2 15.2 38.6 12.8 C38.3 11.4 37.5 9.9 36.2 9 C34.4 7.8 32.6 8.3 31.5 9.8 C30.4 8.3 28.5 7 26 7 Z"
            fill={momoFill}
            stroke={momoStroke}
            strokeWidth="1.9"
            strokeLinejoin="round"
          />

          {/* Subtle bottom shadow */}
          <path
            d="M7.5 29 C11.5 35.5 18.2 37.8 26 37.8 C33.8 37.8 40.5 35.5 44.5 29 C40 33.2 33.5 34.8 26 34.8 C18.5 34.8 12 33.2 7.5 29 Z"
            fill={momoShade}
            opacity="0.7"
          />

          {/* Top pleat fold lines */}
          <path
            d="M20.5 10.2 C21.2 14.2 22.4 16.7 23.4 18.2"
            stroke={momoStroke}
            strokeWidth="1.35"
            strokeLinecap="round"
          />
          <path
            d="M26 7.6 L26 17.6"
            stroke={momoStroke}
            strokeWidth="1.35"
            strokeLinecap="round"
          />
          <path
            d="M31.5 10.2 C30.8 14.2 29.6 16.7 28.6 18.2"
            stroke={momoStroke}
            strokeWidth="1.35"
            strokeLinecap="round"
          />
          <path
            d="M15.4 12.2 C16.8 15.4 18.4 17.4 19.6 18.8"
            stroke={momoStroke}
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          <path
            d="M36.6 12.2 C35.2 15.4 33.6 17.4 32.4 18.8"
            stroke={momoStroke}
            strokeWidth="1.2"
            strokeLinecap="round"
          />

          {/* Cute winking face */}
          <circle cx="19.5" cy="25.5" r="1.95" fill={faceColor} />
          <path
            d="M29.5 23.6 L33.2 25.4 L29.5 27.1"
            stroke={faceColor}
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M22.8 29.2 C24.6 31.1 27.4 31.1 29.2 29.2"
            stroke={faceColor}
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <ellipse cx="16.2" cy="28.3" rx="2.3" ry="1.3" fill="#FF7A59" opacity="0.45" />
          <ellipse cx="35.8" cy="28.3" rx="2.3" ry="1.3" fill="#FF7A59" opacity="0.45" />

          {/* Front chopstick gripping the momo diagonally */}
          <path
            d="M8.5 26.5 L59 53"
            stroke={chopstickColor}
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <path
            d="M2 23 L8.5 26.5"
            stroke={chopstickColor}
            strokeWidth="2.3"
            strokeLinecap="round"
          />
          <path
            d="M11 27.8 L58 52.3"
            stroke="#D6A87C"
            strokeWidth="0.9"
            strokeLinecap="round"
            opacity="0.7"
          />
        </g>

        {/* Remaining wordmark YUMEE */}
        <text
          x="93"
          y="46"
          fill={textColor}
          fontFamily="Poppins, sans-serif"
          fontWeight="300"
          fontSize="40"
          letterSpacing="3"
        >
          YUMEE
        </text>

        {showTagline && (
          <text
            x="4"
            y="71"
            fill={isLight ? 'rgba(255,255,255,0.72)' : '#5E646A'}
            fontFamily="Poppins, sans-serif"
            fontWeight="500"
            fontSize="8.8"
            letterSpacing="3.8"
          >
            THE TASTE OF DARJEELING
          </text>
        )}
      </svg>
    </span>
  );
}
