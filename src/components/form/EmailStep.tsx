import { useState, type FormEvent } from 'react'
import InfoBanner from '../ui/InfoBanner'
import TextInput from '../ui/TextInput'
import Loader from '../ui/Loader'
import StepActions from './StepActions'

type Props = { onNext: () => void; onBack: () => void }

const isEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
const LOADING_DELAY = 500

const EmailStep = ({ onNext, onBack }: Props) => {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const valid = isEmail(email.trim())
  const showError = submitted && !valid

  const submit = (e: FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    if (!valid || loading) return
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      onNext()
    }, LOADING_DELAY)
  }

  if (loading) return <Loader label="Identification des offres les moins chères..." />

  return (
    <form className="mx-auto text-center md:w-[550px]" onSubmit={submit}>
      <h2 className="text-left text-lg text-primaryMeta lg:text-[22px]">
        Quelle est votre adresse e-mail ?
      </h2>
      <InfoBanner variant="check">
        Votre e-mail est utilisé uniquement pour traiter votre demande. Pas de Spam.
      </InfoBanner>
      <div className="mx-auto mt-6 text-left">
        <TextInput
          type="email"
          inputMode="email"
          name="email"
          autoComplete="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          invalid={showError}
        />
        {showError && (
          <p className="mt-2 text-sm text-red-500">
            {email.trim() === '' ? 'Veuillez saisir votre email.' : 'Veuillez saisir un email valide.'}
          </p>
        )}
      </div>
      <StepActions onBack={onBack} label="Continuer" submit className="mx-auto mt-6" />
    </form>
  )
}

export default EmailStep
