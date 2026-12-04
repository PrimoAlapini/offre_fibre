import { useState } from 'react'
import { rdvOperators } from '../../data/rdv'

const gridCols = (n: number) => {
  if (n <= 4) return 'grid-cols-2 md:grid-cols-4'
  return n === 5 ? 'grid-cols-3 md:grid-cols-5' : 'grid-cols-3 md:grid-cols-6'
}

const OperatorPicker = ({ provider }: { provider?: string }) => {
  const operators = rdvOperators(provider)
  const [preference, setPreference] = useState<string | null>(null)
  const chosen = operators.find((op) => op.id === preference)

  return (
    <div>
      <span className="font-bold text-primaryMeta">Vous avez déjà un opérateur en tête ?</span>
      {chosen ? (
        <div className="mt-4 flex items-center gap-4 rounded-xl border-2 border-brand-500 bg-brand-500/5 px-5 py-4">
          <img src={chosen.logo} alt={chosen.label} className="h-12 w-auto object-contain" />
          <div className="flex-1">
            <p className="text-sm font-semibold text-brand-600">{chosen.label}</p>
            <p className="text-xs text-gray-500">Opérateur sélectionné</p>
          </div>
          <button type="button" onClick={() => setPreference(null)} className="text-xs font-medium text-gray-400 underline hover:text-gray-600">
            Modifier
          </button>
        </div>
      ) : (
        <div className={`mt-4 grid gap-2.5 ${gridCols(operators.length)}`}>
          {operators.map((op) => (
            <button
              key={op.id}
              type="button"
              onClick={() => setPreference(op.id)}
              className="flex flex-col items-center justify-center gap-2 rounded-xl border-2 border-gray-200 bg-white px-2 py-4 text-center text-sm font-medium text-gray-700 transition-colors hover:border-brand-300"
            >
              <img src={op.logo} alt={op.label} className="h-14 w-auto object-contain" />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export default OperatorPicker
