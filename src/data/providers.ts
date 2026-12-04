import { asset } from '../utils/asset'

export type Provider = { id: string; label: string; logo?: string }

export const providers: Provider[] = [
  { id: 'aucun', label: 'Aucun' },
  { id: 'orange', label: 'Orange', logo: asset('/orange.avif') },
  { id: 'sfr', label: 'SFR', logo: asset('/sfr.avif') },
  { id: 'sosh', label: 'Sosh', logo: asset('/sosh.png') },
  { id: 'red', label: 'RED', logo: asset('/red.jpg') },
  { id: 'bouygues', label: 'Bouygues', logo: asset('/bouygues.avif') },
  { id: 'free', label: 'Free', logo: asset('/free.avif') },
  { id: 'autre', label: 'Autre' },
]
