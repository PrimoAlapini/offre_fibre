import { SunIcon } from '../ui/RdvIcons'

type Props = {
  label: string
  slots: string[]
  selected: string | null
  onSelect: (slot: string) => void
  className?: string
}

const SlotSection = ({ label, slots, selected, onSelect, className = '' }: Props) => (
  <>
    <p
      className={`mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-gray-400 ${className}`}
    >
      <SunIcon className="h-4 w-4 text-amber-400" />
      {label}
    </p>
    <div className="grid grid-cols-3 gap-2">
      {slots.map((slot) => (
        <button
          key={slot}
          type="button"
          onClick={() => onSelect(slot)}
          className={`flex items-center justify-center gap-1.5 rounded-lg border py-2.5 text-center text-sm font-medium transition ${
            selected === slot
              ? 'border-brand-500 bg-brand-500/10 text-brand-600'
              : 'border-gray-200 bg-gray-50 text-gray-700 hover:border-brand-300'
          }`}
        >
          {slot}
        </button>
      ))}
    </div>
  </>
)

export default SlotSection
