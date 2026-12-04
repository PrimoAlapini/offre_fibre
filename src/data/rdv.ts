import { asset } from '../utils/asset'

export type Operator = { id: string; label: string; logo: string }

const OPERATORS: Operator[] = [
  { id: 'orange', label: 'Orange', logo: asset('/orange.png') },
  { id: 'sosh', label: 'Sosh', logo: asset('/sosh.png') },
  { id: 'bouygues', label: 'Bouygues Telecom', logo: asset('/bouygues.png') },
  { id: 'sfr', label: 'SFR', logo: asset('/sfr.png') },
  { id: 'free', label: 'Free', logo: asset('/Free_logo.png') },
]

const CHEAPEST: Operator = { id: 'Le moins cher', label: 'Le moins cher', logo: asset('/le_moins_cher.webp') }

const EXCLUDED: Record<string, string[]> = {
  orange: ['orange', 'sosh'],
  sosh: ['orange', 'sosh'],
  sfr: ['sfr'],
  red: ['sfr'],
  free: ['free'],
  bouygues: ['bouygues'],
}

export const rdvOperators = (provider?: string): Operator[] => {
  const excluded = (provider && EXCLUDED[provider]) || []
  return [...OPERATORS.filter((op) => !excluded.includes(op.id)), CHEAPEST]
}

export const nextSteps = [
  {
    num: '01',
    title: "Diagnostic personnalisé : trouvez l'offre idéale",
    text: 'Échangez avec un conseiller pour faire le point sur vos besoins fibre et mobile.',
  },
  {
    num: '02',
    title: "Tranquillité assurée : on s'occupe de tout",
    text: 'Nous mettons en place votre offre et la résiliation auprès de votre opérateur actuel.',
  },
  {
    num: '03',
    title: 'Accompagnement personnalisé',
    text: "Un conseiller reste a votre disposition jusqu'a la mise en service de votre offre.",
  },
]

export const recommendation = {
  title: 'Réduisez votre facture d’énergie en 2 minutes',
  text: "Économisez jusqu'à 326 €/an sur votre facture d'énergie. Votre offre est gratuite. La décision, c'est vous.",
  image: asset('/energie.jpeg'),
  link: 'https://bonplans-energie.fr/',
}
