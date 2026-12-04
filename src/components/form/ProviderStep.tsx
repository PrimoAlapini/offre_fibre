import { useState } from 'react'
import { providers } from '../../data/providers'
import ProviderOption from './ProviderOption'
import StepActions from './StepActions'

type Props = { onNext: (provider: string) => void; onBack: () => void }

const ProviderStep = ({ onNext, onBack }: Props) => {
  const [selected, setSelected] = useState<string | null>(null)
  const [error, setError] = useState(false)

  const select = (id: string) => {
    setSelected(id)
    setError(false)
    onNext(id)
  }

  return (
    <div className="mx-auto flex flex-col md:max-w-[550px]">
      <h2 className="text-left text-lg text-gray-800 lg:text-[22px]">
        Quel est votre opérateur actuel pour la box internet ?
      </h2>
      <div className="mt-6 grid w-full grid-cols-2 gap-3">
        {providers.map((p) => (
          <ProviderOption key={p.id} provider={p} selected={selected === p.id} onSelect={select} />
        ))}
      </div>
      {error && (
        <p className="mt-2 text-left text-sm text-red-500">
          Merci de sélectionner votre opérateur actuel.
        </p>
      )}
      <StepActions
        onBack={onBack}
        onNext={() => (selected ? onNext(selected) : setError(true))}
        className="mx-auto mt-6 w-[95%] md:w-full"
      />
    </div>
  )
}

export default ProviderStep
