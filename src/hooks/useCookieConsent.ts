import { useState } from 'react'
import { allOptions, type CookieKey, type CookieOptions } from '../data/cookies'

const STORAGE_KEY = 'consentMode'

const readStored = (): CookieOptions | null => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as CookieOptions) : null
  } catch {
    return null
  }
}

export const useCookieConsent = () => {
  const [options, setOptions] = useState<CookieOptions>(() => readStored() ?? allOptions(true))
  const [bannerOpen, setBannerOpen] = useState(() => readStored() === null)
  const [settingsOpen, setSettingsOpen] = useState(false)

  const save = (value: CookieOptions) => {
    setOptions(value)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(value))
    setBannerOpen(false)
    setSettingsOpen(false)
  }

  return {
    options,
    bannerOpen,
    settingsOpen,
    toggleBanner: () => setBannerOpen((open) => !open),
    acceptAll: () => save(allOptions(true)),
    declineAll: () => save(allOptions(false)),
    saveSettings: () => save(options),
    toggleOption: (key: CookieKey) => setOptions((prev) => ({ ...prev, [key]: !prev[key] })),
    openSettings: () => {
      setSettingsOpen(true)
      setBannerOpen(false)
    },
    closeSettings: () => {
      setSettingsOpen(false)
      setBannerOpen(true)
    },
  }
}

export type CookieConsentState = ReturnType<typeof useCookieConsent>
