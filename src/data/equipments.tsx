import type { ReactNode } from 'react'
import EquipmentIcon from '../components/ui/EquipmentIcon'

export type Equipment = { id: string; label: string; icon: ReactNode }

export const equipments: Equipment[] = [
  {
    id: 'ADSL',
    label: 'ADSL',
    icon: (
      <EquipmentIcon>
        <path d="M2 8.82a15 15 0 0 1 20 0M5 12.86a10 10 0 0 1 14 0M8.5 16.9a5 5 0 0 1 7 0" />
        <circle cx="12" cy="20" r="1" fill="currentColor" />
      </EquipmentIcon>
    ),
  },
  {
    id: 'Fibre',
    label: 'Fibre',
    icon: (
      <EquipmentIcon>
        <path d="M13 2L4.5 13.5H11L10 22l8.5-11.5H12L13 2z" />
      </EquipmentIcon>
    ),
  },
  {
    id: 'Box 5G',
    label: 'Box 5G',
    icon: (
      <EquipmentIcon>
        <rect x="5" y="2" width="14" height="16" rx="2" />
        <path d="M9 22h6M12 18v4" />
        <path d="M9 8h6M9 12h4" />
      </EquipmentIcon>
    ),
  },
]
