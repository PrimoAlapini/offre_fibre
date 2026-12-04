import type { OfferType } from '../../data/offerTypes'

type Props = { offer: OfferType; selected: boolean; onSelect: (id: string) => void }

const OfferOption = ({ offer, selected, onSelect }: Props) => (
  <button
    type="button"
    onClick={() => onSelect(offer.id)}
    aria-pressed={selected}
    className={`flex flex-col items-center gap-2 rounded-xl border-2 px-3 py-4 text-center transition-colors ${
      selected
        ? 'border-secondaryMeta bg-secondaryMeta/5 text-slate-800'
        : 'border-gray-200 bg-white text-gray-900 hover:border-secondaryMeta/50'
    }`}
  >
    <span className={selected ? 'text-secondaryMeta' : 'text-gray-500'}>{offer.icon}</span>
    <span className="text-xs font-semibold leading-tight md:text-sm">{offer.label}</span>
  </button>
)

export default OfferOption
