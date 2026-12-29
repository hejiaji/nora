import React from 'react';

export const SleepingCat = () => (
  <svg className="sleeping-cat" viewBox="0 0 80 49" strokeWidth="2" aria-hidden="true">
    <path d="M13 23Q17 17 26 17L35 9Q37 14 37 22C42 26 44 30 42 36M13 23 5 17Q3 24 7 30C1 40 12 44 25 43L41 43"/>
    <path d="M14 32Q17 35 20 31M29 29Q32 31 34 27M23 35l2-1-1 2-1-1ZM13 38l-10 2M12 35l-9-1M32 34l11-3"/>
    <path d="M37 13C56 -2 77 11 75 29C73 46 56 43 42 43C32 43 32 35 41 35C49 35 56 36 60 33Q65 30 61 26"/>
    <path d="M45 9l2 5M51 7l3 5M58 7l2 4M47 36l-1 6M54 35v5M20 19l2 4M25 18l1 3"/>
  </svg>
);

export const Heart = () => (
  <svg className="heart" viewBox="0 0 44 38" strokeWidth="2" aria-hidden="true">
    <path d="M19 33C16 29 -1 16 4 8C9 0 18 11 20 16C24 7 36 -4 40 5C44 14 26 28 20 35L17 30"/>
  </svg>
);

export const Candle = () => (
  <svg viewBox="0 0 30 34" className="candle" strokeWidth="1.65" aria-hidden="true">
    <path className="flame" d="M15 2C16 7 20 7 19 11C18 15 11 15 11 10C11 7 14 6 15 2Z" />
    <path d="M15 13v5m-7-1q7-2 14 0v12q-7 2-14 0ZM8 17q6 3 14 0M4 30q10 4 22 0M12 21v3" />
    <path className="rays" d="M6 10H2M24 10h4M8 5 5 2M22 5l3-3" />
  </svg>
);

export const Arrow = () => (
  <svg className="arrow" viewBox="0 0 24 24" strokeWidth="1.6" aria-hidden="true">
    <path d="M3 12h17M13 5l7 7-7 7" />
  </svg>
);

export const Spark = () => (
  <svg className="spark" viewBox="0 0 20 26" aria-hidden="true">
    <path fill="currentColor" stroke="none" d="M10 0C9 9 7 12 0 13C7 14 9 17 10 26C11 17 13 14 20 13C13 12 11 9 10 0"/>
  </svg>
);

export const Paws = () => (
  <svg className="paws" viewBox="0 0 126 110" stroke="none" aria-hidden="true">
    {['translate(10 70) rotate(-14)', 'translate(47 43) rotate(3)', 'translate(72 10) rotate(20)'].map(position => (
      <g key={position} transform={position} fill="currentColor">
        <ellipse cx="4" cy="12" rx="3" ry="4.5" transform="rotate(-28 4 12)"/>
        <ellipse cx="11" cy="6" rx="3.4" ry="5"/>
        <ellipse cx="20" cy="6" rx="3.4" ry="5"/>
        <ellipse cx="27" cy="12" rx="3" ry="4.5" transform="rotate(28 27 12)"/>
        <path d="M7 20Q16 5 24 20C31 32 19 26 15 26S0 31 7 20Z"/>
      </g>
    ))}
  </svg>
);
