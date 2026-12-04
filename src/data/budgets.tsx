import type { ReactNode } from 'react'
import Icon from '../components/ui/EquipmentIcon'

export type Budget = { id: string; label: string; icon: ReactNode }

export const budgets: Budget[] = [
  {
    id: 'cheapest',
    label: 'Le Moins Cher Possible',
    icon: (
      <Icon strokeWidth={1.5}>
        <path d="M12 1v22M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
      </Icon>
    ),
  },
  {
    id: 'under_40',
    label: 'Moins de 40 €/mois',
    icon: (
      <Icon strokeWidth={1.5}>
        <circle cx="12" cy="12" r="10" />
        <path d="M12 6v12M15 9.5H10.5a2.5 2.5 0 0 0 0 5H15" />
      </Icon>
    ),
  },
  {
    id: 'up_to_60',
    label: "Jusqu'à 60 €/mois",
    icon: (
      <Icon strokeWidth={1.5}>
        <rect x="2" y="6" width="20" height="12" rx="2" />
        <path d="M12 9v6M15 12H9" />
        <circle cx="12" cy="12" r="3" />
      </Icon>
    ),
  },
  {
    id: 'help_me',
    label: 'Aidez-moi à choisir',
    icon: (
      <Icon strokeWidth={1.5}>
        <circle cx="12" cy="12" r="10" />
        <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
        <circle cx="12" cy="17" r=".5" fill="currentColor" />
      </Icon>
    ),
  },
]
