import { useState } from 'react'
import { timings } from '../../data/timings'
import InfoBanner from '../ui/InfoBanner'
import StepActions from './StepActions'
import TimingOption from './TimingOption'

type Props = { onNext: () => void; onBack: () => void }

const TimingStep = ({ onNext, onBack }: Props) => {
  const [selected, setSelected] = useState<string | null>(null)

  const select = (id: string) => {
    setSelected(id)
    onNext()
  }

  return (
    <div className="mx-auto text-center md:w-[550px]">
      <h2 className="text-left text-lg lg:text-[22px]">Quand souhaitez-vous être raccordé ?</h2>
      <InfoBanner>Des créneaux rapides sont disponibles.</InfoBanner>
      <div className="mx-auto mt-6 grid grid-cols-1 gap-3">
        {timings.map((timing) => (
          <TimingOption
            key={timing.id}
            timing={timing}
            selected={selected === timing.id}
            onSelect={select}
          />
        ))}
      </div>
      <StepActions onBack={onBack} onNext={onNext} disabled={!selected} className="mx-auto mt-6" />
    </div>
  )
}

export default TimingStep
