export type Day = { date: Date; slots: string[] }

const SLOT_MINUTES = 30
const OPEN = 10 * 60
const pad = (n: number) => n.toString().padStart(2, '0')
const toTime = (m: number) => `${pad(Math.floor(m / 60))}:${pad(m % 60)}`

const daySlots = (date: Date, now: Date) => {
  const day = date.getDay()
  if (day === 0) return []
  const close = day === 6 ? 17 * 60 + 30 : 19 * 60
  const isToday = date.toDateString() === now.toDateString()
  const minStart = isToday ? now.getHours() * 60 + now.getMinutes() + SLOT_MINUTES : 0
  const slots: string[] = []
  for (let m = OPEN; m < close; m += SLOT_MINUTES) if (m >= minStart) slots.push(toTime(m))
  return slots
}

export const buildDays = (count = 3, now = new Date()): Day[] => {
  const days: Day[] = []
  const cursor = new Date(now)
  cursor.setHours(0, 0, 0, 0)
  for (let i = 0; i < 14 && days.length < count; i++) {
    const slots = daySlots(cursor, now)
    if (slots.length > 0) days.push({ date: new Date(cursor), slots })
    cursor.setDate(cursor.getDate() + 1)
  }
  return days
}

export const isMorning = (slot: string) => parseInt(slot, 10) < 12

export const formatDay = (date: Date) =>
  date.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })

export const formatAppointment = (date: Date, time: string) => {
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const diff = Math.round((date.getTime() - today.getTime()) / 864e5)
  const [h, m] = time.split(':')
  const hour = m === '00' ? `${Number(h)}h` : `${Number(h)}h${m}`
  if (diff === 0) return `à ${hour}`
  if (diff === 1) return `demain à ${hour}`
  return `${date.toLocaleDateString('fr-FR', { weekday: 'long' })} à ${hour}`
}

export const isCallCenterOpen = (now = new Date()) => {
  const day = now.getDay()
  const hour = now.getHours()
  if (day === 0) return false
  return day === 6 ? hour >= 10 && hour < 17 : hour >= 9 && hour < 19
}
