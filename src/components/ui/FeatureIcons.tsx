const box = { xmlns: 'http://www.w3.org/2000/svg', viewBox: '0 0 64 64', fill: 'none', className: 'h-16 w-16' }

export const InternetIcon = () => (
  <svg {...box}>
    <path d="M8 44a24 24 0 0 1 48 0" stroke="#f5821f" strokeWidth="4" strokeLinecap="round" />
    <path d="M16 44a16 16 0 0 1 32 0" stroke="#132c4e" strokeWidth="3" strokeLinecap="round" />
    <path
      d="M32 44V28"
      stroke="#e74c3c"
      strokeWidth="3"
      strokeLinecap="round"
      transform="rotate(45 32 44)"
    />
    <circle cx="32" cy="44" r="3" fill="#132c4e" />
    <rect x="6" y="46" width="52" height="6" rx="3" fill="#f5821f" opacity=".15" />
  </svg>
)

export const MobileIcon = () => (
  <svg {...box}>
    <rect x="18" y="6" width="28" height="52" rx="5" stroke="#132c4e" strokeWidth="3" fill="#eaf0f8" />
    <rect x="24" y="16" width="7" height="7" rx="1.5" fill="#f5821f" />
    <rect x="33" y="16" width="7" height="7" rx="1.5" fill="#3b82f6" />
    <rect x="24" y="26" width="7" height="7" rx="1.5" fill="#22c55e" />
    <rect x="33" y="26" width="7" height="7" rx="1.5" fill="#eab308" />
    <circle cx="32" cy="50" r="3" stroke="#132c4e" strokeWidth="2" />
  </svg>
)

export const TvIcon = () => (
  <svg {...box}>
    <rect x="8" y="16" width="48" height="34" rx="4" stroke="#132c4e" strokeWidth="3" fill="#eaf0f8" />
    <rect x="14" y="22" width="36" height="22" rx="2" fill="#f5821f" opacity=".18" />
    <path d="M24 56h16" stroke="#132c4e" strokeWidth="3" strokeLinecap="round" />
    <path d="M36 6l-4 10M28 6l4 10" stroke="#e74c3c" strokeWidth="2.5" strokeLinecap="round" />
    <circle cx="44" cy="12" r="3" fill="#f5821f" />
    <path d="M43 11l2 1-2 1z" fill="white" />
  </svg>
)
