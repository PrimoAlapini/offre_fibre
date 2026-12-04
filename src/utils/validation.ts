const hasLetter = (value: string) => /[a-zA-ZÀ-ÖØ-öø-ÿ]/.test(value)

export const nameError = (value: string) => {
  const trimmed = value.trim()
  if (trimmed.length < 3) return 'Veuillez saisir minimum 3 caractères.'
  return hasLetter(trimmed) ? null : 'Le champ doit contenir au moins une lettre.'
}

const toNational = (value: string) => {
  const digits = value.replace(/[^0-9+]/g, '')
  if (digits.startsWith('+33')) return `0${digits.slice(3).replace(/^0/, '')}`
  return digits
}

const INVALID = 'Merci de saisir un numéro de mobile valide.'

export const phoneError = (value: string) => {
  const digits = toNational(value).replace(/\D/g, '')
  if (digits.length < 2) return null
  if (!digits.startsWith('06') && !digits.startsWith('07'))
    return 'Veuillez saisir un numéro de mobile valide'
  if (digits.length < 4) return null
  for (let d = 0; d <= 9; d++) if (digits.includes(`${d}`.repeat(8))) return INVALID
  for (let d = 1; d <= 9; d++) if (new RegExp(`(0${d}){4,}`).test(digits)) return INVALID
  return digits.includes('12345678') ? INVALID : null
}

export const isValidPhone = (value: string) =>
  phoneError(value) === null && /^0[67]\d{8}$/.test(toNational(value))

export const formatPhone = (value: string) => {
  const clean = value.replace(/[^0-9+]/g, '')
  if (clean.startsWith('+33')) {
    const rest = clean.slice(3).replace(/^0/, '').slice(0, 9)
    const parts = rest.match(/^(\d?)(\d{0,2})(\d{0,2})(\d{0,2})(\d{0,2})/) ?? []
    return ['+33', ...parts.slice(1)].filter(Boolean).join(' ')
  }
  const parts = clean.slice(0, 10).match(/(\d{1,2})/g) ?? []
  return parts.join(' ')
}
