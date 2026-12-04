import { useRef, useState } from 'react'
import { formatPhone, isValidPhone, phoneError } from '../utils/validation'

const SUBMIT_DELAY = 1200

export const useContactForm = (onSubmit: (phone: string) => void) => {
  const [phone, setPhone] = useState('')
  const [consent, setConsent] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [sending, setSending] = useState(false)
  const sent = useRef(false)

  const send = (phoneValue: string, consentValue: boolean, force = false) => {
    if (force) setSubmitted(true)
    if (!isValidPhone(phoneValue) || !consentValue || sent.current) return
    sent.current = true
    setSending(true)
    setTimeout(() => onSubmit(phoneValue), SUBMIT_DELAY)
  }

  const changePhone = (raw: string) => {
    const formatted = formatPhone(raw.replace(/[^0-9+\s]/g, ''))
    setPhone(formatted)
    send(formatted, consent)
  }

  const changeConsent = (checked: boolean) => {
    setConsent(checked)
    send(phone, checked)
  }

  const liveError = phone.length > 1 ? phoneError(phone) : null
  const invalid = submitted && !isValidPhone(phone)
  const error = liveError ?? (invalid ? 'Veuillez entrer un numéro de téléphone valide.' : null)

  return {
    phone,
    consent,
    sending,
    error,
    consentError: submitted && !consent,
    changePhone,
    changeConsent,
    submit: () => send(phone, consent, true),
  }
}
