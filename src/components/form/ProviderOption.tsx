import type { Provider } from '../../data/providers'

type Props = { provider: Provider; selected: boolean; onSelect: (id: string) => void }

const Marker = ({ id, selected }: { id: string; selected: boolean }) => {
  if (id === 'aucun')
    return (
      <span
        className={`h-5 w-5 shrink-0 rounded-full border-2 transition-colors ${selected ? 'border-brand-500 bg-brand-500' : 'border-gray-300'}`}
      />
    )
  return (
    <span className="flex shrink-0 gap-1">
      {[0, 1, 2].map((dot) => (
        <span
          key={dot}
          className={`h-1.5 w-1.5 rounded-full transition-colors ${selected ? 'bg-brand-500' : 'bg-gray-800'}`}
        />
      ))}
    </span>
  )
}

const ProviderOption = ({ provider, selected, onSelect }: Props) => (
  <button
    type="button"
    onClick={() => onSelect(provider.id)}
    className={`flex items-center justify-center gap-3 rounded-lg border-2 bg-white px-4 py-3 text-left transition-all ${
      selected
        ? 'border-brand-500 shadow-md ring-2 ring-brand-200'
        : 'border-gray-200 hover:border-brand-300 hover:shadow-sm'
    }`}
  >
    <span className="flex shrink-0 items-center justify-center">
      {provider.logo ? (
        <img src={provider.logo} alt={provider.label} className="h-10 w-14 object-contain" />
      ) : (
        <Marker id={provider.id} selected={selected} />
      )}
    </span>
    <span className="text-base font-semibold text-gray-800">{provider.label}</span>
  </button>
)

export default ProviderOption
