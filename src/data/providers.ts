export type Provider = { id: string; label: string; logo?: string }

export const providers: Provider[] = [
  { id: 'aucun', label: 'Aucun' },
  { id: 'orange', label: 'Orange', logo: '/orange.avif' },
  { id: 'sfr', label: 'SFR', logo: '/sfr.avif' },
  { id: 'sosh', label: 'Sosh', logo: '/sosh.png' },
  { id: 'red', label: 'RED', logo: '/red.jpg' },
  { id: 'bouygues', label: 'Bouygues', logo: '/bouygues.avif' },
  { id: 'free', label: 'Free', logo: '/free.avif' },
  { id: 'autre', label: 'Autre' },
]
