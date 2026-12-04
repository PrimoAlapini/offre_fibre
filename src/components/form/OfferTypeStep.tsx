import { useState } from 'react'
import { offerTypes } from '../../data/offerTypes'
import Button from '../ui/Button'
import OfferOption from './OfferOption'

type Props = { onNext: () => void }

const OfferTypeStep = ({ onNext }: Props) => {
  const [selected, setSelected] = useState<string | null>(null)
  const [submitted, setSubmitted] = useState(false)

  const select = (id: string) => {
    setSelected(id)
    onNext()
  }

  return (
    <div className="text-center">
      <h2 className="mb-6 text-left text-[24px] font-medium text-primaryMeta lg:text-[28px]">
        Quelle box cherchez-vous ?
      </h2>
      <div className="mx-auto md:max-w-[600px]">
        <div className="grid grid-cols-2 gap-2 md:gap-3">
          {offerTypes.map((offer) => (
            <OfferOption
              key={offer.id}
              offer={offer}
              selected={selected === offer.id}
              onSelect={select}
            />
          ))}
        </div>
        {submitted && !selected && (
          <p className="mt-4 text-left text-sm text-red-500">Merci de choisir une option.</p>
        )}
        <div className="mx-auto mt-4 flex items-center gap-4">
          <Button onClick={() => (selected ? onNext() : setSubmitted(true))} className="flex-1 text-lg text-white md:text-base">
            Calculer mes économies
          </Button>
        </div>
      </div>
    </div>
  )
}

export default OfferTypeStep
