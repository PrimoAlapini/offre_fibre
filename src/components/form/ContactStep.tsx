import type { FormEvent } from 'react'
import { consentPartners, joinPartners } from '../../data/consentPartners'
import { useContactForm } from '../../hooks/useContactForm'
import InfoBanner from '../ui/InfoBanner'
import ConsentCheckbox from './ConsentCheckbox'
import LegalNotice from './LegalNotice'
import PhoneInput from './PhoneInput'
import StepActions from './StepActions'

type Props = {
  firstname?: string
  provider?: string
  onNext: (phone: string) => void
  onBack: () => void
}

const ContactStep = ({ firstname, provider, onNext, onBack }: Props) => {
  const form = useContactForm(onNext)

  const submit = (e: FormEvent) => {
    e.preventDefault()
    form.submit()
  }

  return (
    <form className="mx-auto flex flex-col md:max-w-[550px]" onSubmit={submit}>
      <h2 className="text-left text-lg text-gray-800 lg:text-[22px]">
        {firstname && <strong>{firstname}, </strong>}
        {firstname ? 'nous' : 'Nous'} avons déniché l'offre idéale pour vous !
      </h2>
      <InfoBanner variant="check">
        Toute communication est exclusivement en rapport avec votre Offre : Pas de Spam.
      </InfoBanner>
      <div className="mt-6 grid gap-2.5 text-left md:mt-8">
        <div>
          <PhoneInput value={form.phone} onChange={form.changePhone} invalid={!!form.error} />
          {form.error && <p className="mt-1 text-sm text-red-500 md:text-xs">{form.error}</p>}
        </div>
        <ConsentCheckbox
          checked={form.consent}
          onChange={form.changeConsent}
          partners={joinPartners(consentPartners(provider))}
        />
        {form.consentError && (
          <p className="text-sm text-red-500 md:text-[12px]">Vous devez accepter pour continuer.</p>
        )}
      </div>
      <StepActions
        onBack={onBack}
        label={form.sending ? 'Envoi en cours…' : 'Obtenir une offre'}
        disabled={form.sending}
        submit
        className="mt-6 w-full"
      />
      <LegalNotice />
    </form>
  )
}

export default ContactStep
