import { useState } from 'react'
import { MAX_USAGES, usages } from '../../data/usages'
import StepActions from './StepActions'
import UsageOption from './UsageOption'

type Props = { onNext: () => void; onBack: () => void }

const UsageStep = ({ onNext, onBack }: Props) => {
  const [selected, setSelected] = useState<string[]>([])

  const toggle = (id: string) =>
    setSelected((prev) => {
      if (prev.includes(id)) return prev.filter((item) => item !== id)
      return prev.length < MAX_USAGES ? [...prev, id] : prev
    })

  return (
    <div className="mx-auto flex flex-col md:max-w-[550px]">
      <div>
        <h2 className="text-left text-lg text-gray-800 lg:text-[22px]">
          Quel est votre usage de votre box internet ?
        </h2>
        <p className="mt-1 text-base text-gray-500 md:text-left md:text-sm">
          (*) Sélectionnez jusqu'à {MAX_USAGES} options
        </p>
      </div>
      <div className="mt-6 flex flex-col gap-3">
        {usages.map((usage) => (
          <UsageOption
            key={usage.id}
            usage={usage}
            checked={selected.includes(usage.id)}
            onToggle={toggle}
          />
        ))}
      </div>
      <StepActions
        onBack={onBack}
        onNext={onNext}
        disabled={selected.length === 0}
        className="mx-auto mt-6 w-[95%] md:max-w-full"
      />
    </div>
  )
}

export default UsageStep
