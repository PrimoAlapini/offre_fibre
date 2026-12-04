import type { Timing } from '../../data/timings'

type Props = { timing: Timing; selected: boolean; onSelect: (id: string) => void }

const TimingOption = ({ timing, selected, onSelect }: Props) => (
  <button
    type="button"
    onClick={() => onSelect(timing.id)}
    className={`flex items-center gap-4 rounded-xl border-2 px-5 py-4 text-left transition-all ${
      selected
        ? 'border-brand-500 bg-brand-50 shadow-md'
        : 'border-gray-200 bg-white hover:border-brand-300 hover:shadow-sm'
    }`}
  >
    <span
      className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 ${selected ? 'border-brand-500' : 'border-gray-300'}`}
    >
      {selected && <span className="h-3 w-3 rounded-full bg-brand-500" />}
    </span>
    <span className="shrink-0 text-brand-500">{timing.icon}</span>
    <span className={`text-[17px] font-semibold ${selected ? 'text-brand-600' : 'text-gray-800'}`}>
      {timing.label}
    </span>
  </button>
)

export default TimingOption
