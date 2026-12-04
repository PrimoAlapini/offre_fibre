const minutesNow = (d: Date) => d.getHours() * 60 + d.getMinutes()

export const isServiceOpen = (d = new Date()) => {
  const day = d.getDay()
  const m = minutesNow(d)
  return day >= 1 && day <= 5 && m >= 600 && m < 1140
}

export const serviceStatus = (d = new Date()) => {
  const day = d.getDay()
  const m = minutesNow(d)
  if (day === 0) return 'Service fermé aujourd’hui'
  if (day === 6) {
    if (m < 600) return 'Ouverture du service à 10h'
    return m >= 1050 ? 'Ouverture du service lundi à 10h' : 'Service ouvert de 10h à 17h30'
  }
  if (m < 600) return 'Ouverture du service à 10h'
  return m >= 1140 ? 'Ouverture du service demain à 10h' : 'Service ouvert de 10h à 19h'
}

export const openingHours = (d = new Date()) =>
  d.getDay() === 6 ? 'le samedi de 10h à 17h30.' : 'du lundi au vendredi de 10h à 19h.'

export const randomBetween = (min: number, max: number) =>
  Math.floor(Math.random() * (max - min + 1)) + min
