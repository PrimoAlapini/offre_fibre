import { useState, type FormEvent } from 'react'
import { nameError } from '../../utils/validation'
import NameField from './NameField'
import StepActions from './StepActions'

type Props = { onNext: (firstname: string) => void; onBack: () => void }

const NameStep = ({ onNext, onBack }: Props) => {
  const [firstname, setFirstname] = useState('')
  const [lastname, setLastname] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const submit = (e: FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    if (!nameError(firstname) && !nameError(lastname)) onNext(firstname.trim())
  }

  return (
    <form className="mx-auto flex flex-col md:max-w-[550px]" onSubmit={submit}>
      <h2 className="text-left text-lg text-primaryMeta lg:text-[22px]">Quel est votre nom ?</h2>
      <div className="mt-4">
        <p className="rounded-lg bg-green-100 px-4 py-3 text-left text-base leading-relaxed text-green-800 md:text-[15px]">
          Juste pour vous adresser une offre personnalisée à votre nom 😃
        </p>
        <div className="mt-6 grid gap-2.5 text-left">
          <NameField
            name="firstname"
            autoComplete="given-name"
            placeholder="Prénom*"
            value={firstname}
            onChange={(e) => setFirstname(e.target.value)}
            error={submitted ? nameError(firstname) : null}
          />
          <NameField
            name="lastname"
            autoComplete="family-name"
            placeholder="Nom*"
            value={lastname}
            onChange={(e) => setLastname(e.target.value)}
            error={submitted ? nameError(lastname) : null}
          />
        </div>
      </div>
      <StepActions onBack={onBack} submit className="mx-auto mt-6 w-full" />
    </form>
  )
}

export default NameStep
