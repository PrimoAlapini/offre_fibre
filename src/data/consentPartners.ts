const PARTNERS = ['Orange', 'Sosh', 'Bouygues Télécom', 'Free']

const EXCLUDED: Record<string, string[]> = {
  orange: ['orange', 'sosh'],
  sosh: ['orange', 'sosh'],
  free: ['free'],
  bouygues: ['bouygues'],
}

export const consentPartners = (provider?: string) => {
  const excluded = (provider && EXCLUDED[provider]) || []
  return PARTNERS.filter((name) => !excluded.some((key) => name.toLowerCase().includes(key)))
}

export const joinPartners = (names: string[]) => {
  if (names.length === 0) return ''
  if (names.length === 1) return `à ${names[0]}`
  return `à ${names.slice(0, -1).join(', ')} et à ${names[names.length - 1]}`
}
