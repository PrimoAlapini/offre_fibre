import type { ReactNode } from 'react'

export type Step = { num: string; title: string; description: string; icon: ReactNode }

export const steps: Step[] = [
  {
    num: '01',
    title: 'Remplissez le formulaire',
    description:
      'Indiquez ce qui compte vraiment entre le prix, le débit, le Wi-Fi, la télévision, le streaming.',
    icon: (
      <>
        <rect x="4" y="3" width="16" height="18" rx="2" />
        <line x1="8" y1="8" x2="16" y2="8" />
        <line x1="8" y1="12" x2="16" y2="12" />
        <line x1="8" y1="16" x2="13" y2="16" />
      </>
    ),
  },
  {
    num: '02',
    title: 'Échangez avec un conseiller',
    description:
      'Pour maximiser les réductions, et vous aider à regrouper vos abonnements Fibre et mobile.',
    icon: (
      <>
        <circle cx="12" cy="8" r="4" />
        <path d="M4 21c0-3.87 3.58-7 8-7s8 3.13 8 7" />
      </>
    ),
  },
  {
    num: '03',
    title: 'Recevez votre offre',
    description:
      'Retrouvez toutes les remises, les réductions et les offres de remboursement sur les offres internet.',
    icon: <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14M22 4 12 14.01l-3-3" />,
  },
]
