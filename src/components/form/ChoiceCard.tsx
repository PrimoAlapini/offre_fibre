import type { ReactNode } from 'react'

type Props = { icon: ReactNode; label: string; selected: boolean; onClick: () => void }

const ChoiceCard = ({ icon, label, selected, onClick }: Props) => (
  <button
    type="button"
    onClick={onClick}
    className={`flex flex-col items-center gap-3 rounded-xl border-2 px-4 py-6 transition-all sm:px-6 sm:py-8 ${
      selected
        ? 'border-brand-500 bg-brand-50 shadow-md'
        : 'border-gray-200 bg-white hover:border-brand-300 hover:shadow-sm'
    }`}
  >
    <span className="text-brand-500">{icon}</span>
    <span
      className={`text-center text-[18px] font-semibold sm:text-base md:text-[17px] ${selected ? 'text-brand-600' : 'text-gray-800'}`}
    >
      {label}
    </span>
  </button>
)

export default ChoiceCard
