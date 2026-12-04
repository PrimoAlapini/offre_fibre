import { useCookieConsent } from '../../hooks/useCookieConsent'
import CookieBanner from './CookieBanner'
import CookieButton from './CookieButton'
import CookieSettings from './CookieSettings'

const CookieConsent = () => {
  const consent = useCookieConsent()

  return (
    <>
      <CookieButton onClick={consent.toggleBanner} />
      {consent.settingsOpen && <CookieSettings consent={consent} />}
      {consent.bannerOpen && (
        <CookieBanner
          onAccept={consent.acceptAll}
          onDecline={consent.declineAll}
          onSettings={consent.openSettings}
        />
      )}
    </>
  )
}

export default CookieConsent
