import React from 'react';

const Logo = ({ className = '' }) => (
  <svg
    className={className}
    viewBox="0 0 800 320"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    aria-label="Company logo"
  >
    {/* Outer rectangle */}
    <rect x="150" y="20" width="500" height="160" rx="6" ry="6" fill="none" stroke="#000" strokeWidth="16" />

    {/* LOGO text centered inside the rectangle */}
    <text
      x="400"
      y="120"
      textAnchor="middle"
      fontFamily="Arial, Helvetica, sans-serif"
      fontWeight="900"
      fontSize="96"
      fill="#000"
    >
      LOGO
    </text>

    {/* ESTD 2025 below the rectangle */}
    <text
      x="400"
      y="230"
      textAnchor="middle"
      fontFamily="Arial, Helvetica, sans-serif"
      fontWeight="500"
      fontSize="40"
      fill="#000"
    >
      ESTD
    </text>
    <text
      x="400"
      y="270"
      textAnchor="middle"
      fontFamily="Arial, Helvetica, sans-serif"
      fontWeight="700"
      fontSize="32"
      fill="#000"
    >
      2025
    </text>
  </svg>
);

export default Logo;