import { asset } from '../utils/asset'

export type Partner = { name: string; logo: string }

export const partners: Partner[] = [
  { name: 'Free', logo: asset('/Free_logo.png') },
  { name: 'Bouygues Telecom', logo: asset('/bouygues.png') },
  { name: 'SFR', logo: asset('/sfr.png') },
]

export const perks = ['✓ Gratuit', '✓ 2 minutes', '✓ Conseiller dédié']

export const heroBadges = ['✓ Gratuit', '✓ 2 min', '✓ Conseiller dédié']

export const footerLinks = [
  { label: 'Gestion des cookies', href: '/gestion_des_cookies' },
  { label: 'Politique de confidentialité', href: '/politique_de_confidentialite' },
  { label: "Conditions générales d'utilisation", href: '/conditions_generales_utilisation' },
]
