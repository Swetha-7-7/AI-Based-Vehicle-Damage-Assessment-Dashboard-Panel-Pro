import React from 'react';

const paths = {
  grid: 'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
  list: 'M9 5h11 M9 12h11 M9 19h11 M4 5h1 M4 12h1 M4 19h1',
  scan: 'M3 8V4h5 M16 4h5v4 M21 16v4h-5 M8 20H3v-4 M8 12l3 3 5-6',
  settings: 'M4 7h10 M18 7h2 M4 17h2 M10 17h10 M14 4v6 M6 14v6',
  car: 'M3 15v-4l3-5h12l3 5v4 M3 12h18 M5 15h14 M6 15v3 M18 15v3 M6 12h2 M16 12h2',
  check: 'M20 12a8 8 0 1 1-16 0 8 8 0 0 1 16 0 M8 12l3 3 5-6',
  pulse: 'M2 12h5l3-7 4 14 3-7h5',
  alert: 'M12 3l10 17H2z M12 9v4 M12 16h.01',
  bell: 'M6 16v-6a6 6 0 0 1 12 0v6l2 2H4z M10 21h4',
  search: 'M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0 M15 15l6 6',
  plus: 'M12 4v16 M4 12h16',
  arrow: 'M4 12h15 M14 7l5 5-5 5',
  chevron: 'M9 6l6 6-6 6',
  down: 'M6 9l6 6 6-6',
  calendar: 'M4 6h16v15H4z M8 3v6 M16 3v6 M4 11h16',
  spark: 'M12 2l2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5z',
  chart: 'M4 20h17 M7 16v-5 M12 16V5 M17 16V8',
  wallet: 'M4 6h15v14H4z M4 8V5l13-2v3 M15 12h6v4h-6z',
  clock: 'M20 12a8 8 0 1 1-16 0 8 8 0 0 1 16 0 M12 7v5l4 2',
  shield: 'M12 3l8 3v6c0 5-4 8-8 10-4-2-8-5-8-10V6z M8 12l3 3 5-6',
  image: 'M3 4h18v16H3z M7 9a2 2 0 1 0 4 0 2 2 0 0 0-4 0 M4 18l6-6 4 4 3-3 4 4',
  gridmark: 'M12 2l9 5v10l-9 5-9-5V7z M3 7l9 5 9-5 M12 12v10',
};

export default function Icon({ name, size = 20, className = '' }) {
  return <svg className={className} width={size} height={size} viewBox="0 0 24 24"
    fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"
    strokeLinejoin="round" aria-hidden="true"><path d={paths[name] || paths.grid} /></svg>;
}
