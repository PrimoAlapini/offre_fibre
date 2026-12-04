import { useMemo, useState } from 'react'
import { buildDays } from '../utils/slots'

type Selection = { day: number; time: string } | null

export const useSlotSelection = () => {
  const days = useMemo(() => buildDays(), [])
  const [openDay, setOpenDay] = useState(0)
  const [selection, setSelection] = useState<Selection>(null)

  const toggleDay = (i: number) => setOpenDay((prev) => (prev === i ? -1 : i))
  const select = (day: number, time: string) => setSelection({ day, time })
  const chosen = selection ? { date: days[selection.day].date, time: selection.time } : null

  return { days, openDay, selection, chosen, toggleDay, select }
}

export type SlotSelection = ReturnType<typeof useSlotSelection>
