import type { ReactNode } from 'react'

const OfferIcon = ({ children }: { children: ReactNode }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-9 w-9 md:h-10 md:w-10"
  >
    {children}
  </svg>
)

export default OfferIcon
