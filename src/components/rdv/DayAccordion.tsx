import { useState } from 'react'
import { formatDay, isMorning, type Day } from '../../utils/slots'
import { ChevronDownIcon, SunIcon } from '../ui/RdvIcons'
import SlotSection from './SlotSection'

type Props = {
  day: Day
  first: boolean
  open: boolean
  selected: string | null
  onToggle: () => void
  onSelect: (slot: string) => void
}

const VISIBLE = 9

const DayAccordion = ({ day, first, open, selected, onToggle, onSelect }: Props) => {
  const [more, setMore] = useState(false)
  const morning = day.slots.filter(isMorning)
  const afternoon = day.slots.filter((s) => !isMorning(s))
  const showAfternoon = afternoon.length > 0 && (more || morning.length === 0)
  const canShowMore = !more && (morning.length > VISIBLE || afternoon.length > 0)
  const props = { selected, onSelect }

  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
      <button type="button" onClick={onToggle} className="flex w-full items-center gap-3 p-4">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-orange-200 p-1 md:px-1.5">
          <SunIcon className="h-8 w-8 text-orange-400" />
        </span>
        <div className="flex-1 text-left">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
            <span className="font-bold capitalize text-primaryMeta">{formatDay(day.date)}</span>
            {first && (
              <span className="rounded bg-orange-100 px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-wider text-gray-900 md:text-[10px]">
                Gratuit · Sans engagement
              </span>
            )}
          </div>
          <span className="text-sm text-gray-500">{day.slots.length} créneaux disponibles</span>
        </div>
        <ChevronDownIcon className={`h-5 w-5 text-gray-400 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <div className="border-t border-gray-100 px-4 pb-4 pt-3">
          {morning.length > 0 && (
            <SlotSection label="Matin" slots={more ? morning : morning.slice(0, VISIBLE)} {...props} />
          )}
          {showAfternoon && (
            <SlotSection label="Après-midi" slots={afternoon} className={morning.length ? 'mt-3' : ''} {...props} />
          )}
          {canShowMore && (
            <button type="button" onClick={() => setMore(true)} className="mt-3 w-full text-center text-sm font-medium text-gray-500 hover:text-brand-600">
              Voir plus de créneaux
            </button>
          )}
        </div>
      )}
    </div>
  )
}

export default DayAccordion
