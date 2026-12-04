import { useRef, useState, type ChangeEvent, type FormEvent } from 'react'
import InfoBanner from '../ui/InfoBanner'
import TextInput from '../ui/TextInput'
import StepActions from './StepActions'

type Props = { onNext: () => void; onBack: () => void }

const isPostalCode = (value: string) => /^[0-9]{5}$/.test(value)

const PostalCodeStep = ({ onNext, onBack }: Props) => {
  const [value, setValue] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const advanced = useRef(false)
  const valid = isPostalCode(value)

  const change = (e: ChangeEvent<HTMLInputElement>) => {
    const digits = e.target.value.replace(/\D/g, '').slice(0, 5)
    setValue(digits)
    if (isPostalCode(digits) && !advanced.current) {
      advanced.current = true
      onNext()
    }
  }

  const submit = (e: FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    if (valid) onNext()
  }

  return (
    <form className="mx-auto text-center md:w-[550px]" onSubmit={submit}>
      <h2 className="text-left text-lg text-primaryMeta lg:text-[22px]">
        Recherche de vos Offres Locales !
      </h2>
      <InfoBanner>Quelle est votre code postal ?</InfoBanner>
      <div className="mx-auto mt-6 text-left">
        <TextInput
          inputMode="numeric"
          maxLength={5}
          placeholder="75001"
          name="postal-code"
          autoComplete="postal-code"
          value={value}
          onChange={change}
          invalid={submitted && !valid}
        />
      </div>
      {submitted && !valid && (
        <p className="mx-auto mt-2 text-left text-sm text-red-500">
          Entrez un code postal à 5 chiffres.
        </p>
      )}
      <StepActions onBack={onBack} label="Continuer" submit className="mx-auto mt-6" />
    </form>
  )
}

export default PostalCodeStep
