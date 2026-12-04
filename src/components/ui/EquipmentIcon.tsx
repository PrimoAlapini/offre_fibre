import type { ReactNode } from 'react'

type Props = { children: ReactNode; strokeWidth?: number }

const EquipmentIcon = ({ children, strokeWidth = 1.75 }: Props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-16 w-16 lg:h-10 lg:w-10"
  >
    {children}
  </svg>
)

export default EquipmentIcon
