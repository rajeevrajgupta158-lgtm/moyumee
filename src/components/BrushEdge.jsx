import React from 'react';

/**
 * Signature torn paint brush-stroke divider matching mahindkar.com's brush-dec.png / brush-dec2.png
 */
export function BrushEdge({ position = 'bottom', color = '#ffffff', className = '' }) {
  const isTop = position === 'top';
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none absolute left-0 right-0 z-20 overflow-hidden leading-none ${
        isTop ? '-top-[1px]' : '-bottom-[1px]'
      } ${className}`}
      style={{ height: '42px' }}
    >
      <svg
        viewBox="0 0 1440 52"
        preserveAspectRatio="none"
        className={`w-full h-full block ${isTop ? 'rotate-180' : ''}`}
      >
        <path
          fill={color}
          d="M0,40 C26,38 40,30 68,34 C94,37 110,27 142,32 C170,36 188,28 214,33 C244,38 262,29 294,31 C326,33 340,26 372,33 C402,39 428,28 456,31 C488,35 504,25 538,32 C568,38 588,30 622,33 C652,36 672,27 704,31 C738,35 758,28 790,34 C824,40 848,26 882,31 C914,36 934,29 968,33 C998,37 1020,27 1054,32 C1086,37 1108,29 1142,34 C1176,39 1198,27 1230,31 C1262,35 1284,29 1318,34 C1352,39 1378,29 1408,32 C1424,34 1434,35 1440,36 L1440,54 L0,54 Z"
        />
        <path
          fill={color}
          opacity="0.55"
          d="M35,28 C58,26 88,27 116,25 C140,24 144,29 112,30 C82,31 50,31 35,28 Z M245,25 C280,22 315,24 345,26 C330,29 285,29 245,25 Z M510,23 C555,20 595,22 630,26 C590,29 545,27 510,23 Z M765,24 C810,21 850,22 895,25 C855,28 805,28 765,24 Z M1020,25 C1065,21 1110,23 1152,26 C1110,29 1060,29 1020,25 Z M1265,26 C1305,23 1350,24 1390,27 C1355,30 1300,30 1265,26 Z"
        />
        <path
          fill={color}
          opacity="0.35"
          d="M168,22 C188,20 208,21 224,23 C206,25 184,25 168,22 Z M428,20 C446,18 468,19 484,21 C466,23 444,23 428,20 Z M690,20 C710,18 730,19 748,21 C728,23 706,23 690,20 Z M940,21 C960,19 980,20 996,22 C978,24 956,24 940,21 Z M1196,22 C1214,20 1234,21 1248,23 C1232,25 1212,25 1196,22 Z"
        />
      </svg>
    </div>
  );
}
