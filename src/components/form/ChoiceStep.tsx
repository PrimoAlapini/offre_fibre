import { useState, type ReactNode } from 'react'
import ChoiceCard from './ChoiceCard'
import StepActions from './StepActions'

type Choice = { id: string; label: string; icon: ReactNode }

type Props = {
  title: string
  choices: Choice[]
  columns: string
  onNext: () => void
  onBack: () => void
}

const ChoiceStep = ({ title, choices, columns, onNext, onBack }: Props) => {
  const [selected, setSelected] = useState<string | null>(null)

  const select = (id: string) => {
    setSelected(id)
    onNext()
  }

  return (
    <div className="mx-auto flex flex-col md:w-[550px]">
      <h2 className="text-left text-lg lg:text-[22px]">{title}</h2>
      <div className={`mt-8 grid gap-4 md:mt-6 ${columns}`}>
        {choices.map((choice) => (
          <ChoiceCard
            key={choice.id}
            icon={choice.icon}
            label={choice.label}
            selected={selected === choice.id}
            onClick={() => select(choice.id)}
          />
        ))}
      </div>
      <StepActions
        onBack={onBack}
        onNext={onNext}
        disabled={!selected}
        className="mx-auto mt-6 w-full"
      />
    </div>
  )
}

export default ChoiceStep
