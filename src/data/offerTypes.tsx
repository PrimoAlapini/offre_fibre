import type { ReactNode } from 'react'
import Icon from '../components/ui/OfferIcon'

export type OfferType = { id: string; label: string; icon: ReactNode }

export const offerTypes: OfferType[] = [
  {
    id: 'offre_fibre',
    label: 'Une offre fibre',
    icon: <Icon><path d="M13 2L4.5 13.5H11L10 22l8.5-11.5H12L13 2z" /></Icon>,
  },
  {
    id: 'box_tv',
    label: 'Une box avec TV',
    icon: (
      <Icon>
        <rect x="2" y="5" width="20" height="13" rx="2" />
        <path d="M8 21h8M12 18v3" />
      </Icon>
    ),
  },
  {
    id: 'box_mobile',
    label: 'Une box + forfait mobile',
    icon: (
      <Icon>
        <rect x="7" y="2" width="10" height="20" rx="2" />
        <path d="M11 18h2" />
      </Icon>
    ),
  },
  {
    id: 'box_tv_canal',
    label: 'Box + TV + Canal+',
    icon: (
      <Icon>
        <rect x="2" y="5" width="14" height="10" rx="1.5" />
        <path d="M6 17h6M9 15v2" />
        <circle cx="20" cy="12" r="3" />
        <path d="M20 10.5v3M18.5 12h3" />
      </Icon>
    ),
  },
  {
    id: 'box_pas_chere',
    label: 'Une box pas chère',
    icon: (
      <Icon>
        <path d="M12 2v6l3-2M12 8l-3-2" />
        <circle cx="12" cy="15" r="6" />
        <path d="M12 12v3h2.5" />
      </Icon>
    ),
  },
  {
    id: 'box_5g',
    label: 'Une box 5G',
    icon: (
      <Icon>
        <path d="M2 8.82a15 15 0 0 1 20 0M5 12.86a10 10 0 0 1 14 0M8.5 16.9a5 5 0 0 1 7 0" />
        <circle cx="12" cy="20" r="1" fill="currentColor" />
      </Icon>
    ),
  },
]
