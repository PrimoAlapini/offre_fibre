import type { ReactNode } from 'react'

type Props = { children: ReactNode; variant?: 'info' | 'check' }

const InfoIcon = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    className="shrink-0 text-green-700"
  >
    <circle cx="12" cy="12" r="10" />
    <path d="M12 11v5" />
    <circle cx="12" cy="7.5" r="0.6" fill="currentColor" />
  </svg>
)

const CheckCircleIcon = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="shrink-0 text-green-600"
  >
    <circle cx="12" cy="12" r="10" />
    <path d="m8 12 3 3 5-6" />
  </svg>
)

const InfoBanner = ({ children, variant = 'info' }: Props) => (
  <div className="mt-4 flex items-center gap-3 rounded-lg bg-green-100 px-4 py-3 text-left text-base text-green-800 md:text-[15px]">
    {variant === 'info' ? <InfoIcon /> : <CheckCircleIcon />}
    {children}
  </div>
)

export default InfoBanner
