import React from 'react';

// Top filigree emblem with lotus/diamond center motif
export const TopEmblem = ({ className = '', color = '#C89B47' }) => (
  <svg
    className={`ornament-top ${className}`}
    width="160"
    height="24"
    viewBox="0 0 160 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M80 5L83.5 12L80 19L76.5 12L80 5Z"
      fill={color}
    />
    <circle cx="80" cy="12" r="2" fill="#5B1E25" />
    <circle cx="70" cy="12" r="3" fill={color} />
    <circle cx="90" cy="12" r="3" fill={color} />
    <circle cx="62" cy="12" r="2" fill={color} />
    <circle cx="98" cy="12" r="2" fill={color} />
    <path
      d="M10 12C30 12 40 8 55 12M150 12C130 12 120 8 105 12"
      stroke={color}
      strokeWidth="1.2"
      strokeLinecap="round"
    />
    <circle cx="10" cy="12" r="2" fill={color} />
    <circle cx="150" cy="12" r="2" fill={color} />
  </svg>
);

// Center Ampersand Divider (& surrounded by gold scrolls)
export const AmpersandDivider = ({ className = '', color = '#C89B47' }) => (
  <div className={`ampersand-divider ${className}`} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '16px', margin: '0.8rem 0' }}>
    <svg width="120" height="12" viewBox="0 0 120 12" fill="none">
      <line x1="0" y1="6" x2="105" y2="6" stroke={color} strokeWidth="1" />
      <circle cx="108" cy="6" r="2.5" fill={color} />
    </svg>
    <span
      style={{
        fontFamily: "'Cormorant Garamond', serif",
        fontStyle: 'italic',
        fontSize: '2rem',
        color: color,
        lineHeight: 1,
        fontWeight: 400
      }}
    >
      &
    </span>
    <svg width="120" height="12" viewBox="0 0 120 12" fill="none">
      <circle cx="12" cy="6" r="2.5" fill={color} />
      <line x1="15" y1="6" x2="120" y2="6" stroke={color} strokeWidth="1" />
    </svg>
  </div>
);

// Lower Divider with lotus heart emblem
export const HeartLotusDivider = ({ className = '', color = '#C89B47' }) => (
  <svg
    className={`ornament-divider ${className}`}
    width="180"
    height="20"
    viewBox="0 0 180 20"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M90 4C92 7 96 10 96 13C96 15.5 93.5 17 90 14C86.5 17 84 15.5 84 13C84 10 88 7 90 4Z"
      fill={color}
    />
    <path
      d="M10 10H75M170 10H105"
      stroke={color}
      strokeWidth="1"
      strokeLinecap="round"
    />
    <circle cx="78" cy="10" r="2.5" stroke={color} strokeWidth="1" fill="none" />
    <circle cx="102" cy="10" r="2.5" stroke={color} strokeWidth="1" fill="none" />
    <circle cx="10" cy="10" r="2" fill={color} />
    <circle cx="170" cy="10" r="2" fill={color} />
  </svg>
);

// Gold Lotus Apex Crown (for paper transition fold)
export const GoldLotusCrown = ({ className = '', color = '#C89B47' }) => (
  <svg
    className={`lotus-crown ${className}`}
    width="48"
    height="36"
    viewBox="0 0 48 36"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M24 2C27 10 36 14 36 22C36 28 30 32 24 32C18 32 12 28 12 22C12 14 21 10 24 2Z"
      fill={color}
    />
    <path
      d="M24 8C29 14 38 18 42 24C44 27 42 31 38 31C32 31 27 26 24 20C21 26 16 31 10 31C6 31 4 27 6 24C10 18 19 14 24 8Z"
      fill={color}
      opacity="0.85"
    />
    <circle cx="24" cy="20" r="3" fill="#5B1E25" />
  </svg>
);

// Star Lotus Emblem for Reception
export const StarLotusEmblem = ({ className = '', color = '#C89B47' }) => (
  <svg
    className={`star-emblem ${className}`}
    width="32"
    height="32"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M16 2L19.5 12.5L30 16L19.5 19.5L16 30L12.5 19.5L2 16L12.5 12.5L16 2Z"
      stroke={color}
      strokeWidth="1.2"
      fill="none"
    />
    <circle cx="16" cy="16" r="4" fill={color} />
  </svg>
);
