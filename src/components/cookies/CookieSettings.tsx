import { cookieOptions } from '../../data/cookies'
import type { CookieConsentState } from '../../hooks/useCookieConsent'
import CookieOptionRow from './CookieOptionRow'
import CookieSettingsIntro from './CookieSettingsIntro'

const actionClass = 'rounded bg-brand-500 px-8 py-2.5 text-white hover:bg-brand-500/90 lg:px-4'

const CloseIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
    <path d="M7 17L16.8995 7.10051" stroke="#FFFFFF" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M7 7.00001L16.8995 16.8995" stroke="#FFFFFF" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

const CookieSettings = ({ consent }: { consent: CookieConsentState }) => (
  <div>
    <div className="fixed inset-0 z-50 bg-black opacity-50" />
    <div className="fixed inset-0 z-50 w-screen md:flex md:items-center md:justify-center">
      <div className="h-full w-full overflow-y-auto bg-white px-10 py-12 text-sm md:h-auto md:w-[98%] lg:w-1/2 lg:text-[15px] xl:w-[38%]">
        <section className="flex flex-col gap-y-4">
          <div className="flex flex-col gap-y-2">
            <div className="flex justify-between">
              <h2 className="text-[15px] font-bold">Paramètres des cookies</h2>
              <button
                type="button"
                onClick={consent.closeSettings}
                aria-label="Fermer"
                className="-mt-4 h-6 rounded bg-brand-500"
              >
                <CloseIcon />
              </button>
            </div>
            <CookieSettingsIntro />
          </div>
          <div className="flex items-center justify-center gap-x-3 border-b-[1px] border-brand-500 pb-3">
            <button type="button" onClick={consent.declineAll} className={actionClass}>
              Tout refuser
            </button>
            <button type="button" onClick={consent.acceptAll} className={actionClass}>
              Tout accepter
            </button>
          </div>
        </section>
        <section className="flex flex-col gap-y-4 px-4 py-6">
          {cookieOptions.map((opt) => (
            <CookieOptionRow
              key={opt.key}
              label={opt.label}
              info={opt.info}
              link={opt.link}
              enabled={consent.options[opt.key]}
              onToggle={() => consent.toggleOption(opt.key)}
            />
          ))}
          <button
            type="button"
            onClick={consent.saveSettings}
            className="mt-4 rounded border-[3px] border-brand-500 bg-white p-3 text-brand-500 hover:bg-brand-500 hover:text-white lg:text-[16px]"
          >
            Sauvegarder paramètres.
          </button>
        </section>
      </div>
    </div>
  </div>
)

export default CookieSettings
