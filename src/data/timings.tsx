import type { ReactNode } from 'react'

export type Timing = { id: string; label: string; icon: ReactNode }

const svg = {
  xmlns: 'http://www.w3.org/2000/svg',
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  className: 'h-5 w-5',
}

export const timings: Timing[] = [
  {
    id: 'asap',
    label: 'Dès que possible',
    icon: <svg {...svg}><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" /></svg>,
  },
  {
    id: 'this_month',
    label: 'Ce mois-ci',
    icon: (
      <svg {...svg}>
        <rect x="3" y="4" width="18" height="18" rx="2" />
        <path d="M16 2v4M8 2v4M3 10h18" />
      </svg>
    ),
  },
  {
    id: '1_3_months',
    label: "D'ici 1 à 3 mois",
    icon: (
      <svg {...svg}>
        <circle cx="12" cy="12" r="10" />
        <path d="M12 6v6l4 2" />
      </svg>
    ),
  },
]

