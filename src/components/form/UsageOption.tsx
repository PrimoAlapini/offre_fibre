import type { Usage } from '../../data/usages'

type Props = { usage: Usage; checked: boolean; onToggle: (id: string) => void }

const UsageOption = ({ usage, checked, onToggle }: Props) => (
  <label
    className={`flex cursor-pointer items-center gap-3 rounded-lg border-2 bg-white px-4 py-3.5 text-left transition-all ${
      checked
        ? 'border-brand-500 shadow-md ring-2 ring-brand-200'
        : 'border-gray-200 hover:border-brand-300 hover:shadow-sm'
    }`}
  >
    <input
      type="checkbox"
      checked={checked}
      onChange={() => onToggle(usage.id)}
      className="h-5 w-5 shrink-0 accent-brand-500"
    />
    <span className="text-lg font-semibold text-gray-800 md:text-base">{usage.label}</span>
  </label>
)

export default UsageOption
