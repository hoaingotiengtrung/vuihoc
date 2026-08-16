import React from 'react';

interface HoaiNgoLogoProps {
  className?: string;
  size?: number | string;
  showBackground?: boolean;
}

export const HoaiNgoLogo: React.FC<HoaiNgoLogoProps> = ({
  className = '',
  size = 40,
  showBackground = true,
}) => {
  return (
    <div
      className={`relative inline-flex items-center justify-center shrink-0 overflow-hidden select-none ${
        showBackground
          ? 'rounded-xl bg-gradient-to-br from-[#ff1e1e] via-[#d6000d] to-[#990008] shadow-sm shadow-red-300/40'
          : ''
      } ${className}`}
      style={{ width: size, height: size }}
    >
      <svg
        viewBox="0 0 512 512"
        className="w-full h-full p-0.5"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g stroke="#ffffff" strokeWidth="28" strokeLinecap="square" strokeLinejoin="miter">
          {/* Outer circle with left gap at (81, 276) */}
          <path
            d="M 81,276 A 175 175 0 1 0 431,256 A 175 175 0 0 0 81,256"
            strokeWidth="28"
          />

          {/* Top Rectangle (口) */}
          <rect
            x="166"
            y="142"
            width="180"
            height="74"
            fill="none"
            stroke="#ffffff"
            strokeWidth="28"
          />

          {/* Under-rectangle horizontal bar */}
          <line x1="146" y1="250" x2="366" y2="250" stroke="#ffffff" strokeWidth="28" />

          {/* Center vertical connection */}
          <line x1="256" y1="250" x2="256" y2="304" stroke="#ffffff" strokeWidth="28" />

          {/* Main horizontal line extending across through center */}
          <line x1="81" y1="304" x2="431" y2="304" stroke="#ffffff" strokeWidth="28" />

          {/* Left diagonal leg stroke */}
          <line x1="256" y1="304" x2="162" y2="398" stroke="#ffffff" strokeWidth="28" />

          {/* Right diagonal leg stroke */}
          <line x1="256" y1="304" x2="350" y2="398" stroke="#ffffff" strokeWidth="28" />
        </g>
      </svg>
    </div>
  );
};
