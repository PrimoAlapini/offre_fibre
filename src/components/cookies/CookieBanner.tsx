import CookieBannerText from './CookieBannerText'

type Props = { onAccept: () => void; onDecline: () => void; onSettings: () => void }

const buttonBase =
  'flex w-full shrink-0 items-center justify-center rounded px-8 py-3.5 text-lg uppercase hover:opacity-90 hover:duration-300 md:w-1/2 lg:w-full lg:px-6 lg:py-3 lg:text-[16px] xl:w-auto'

const CookieBanner = ({ onAccept, onDecline, onSettings }: Props) => (
  <>
    <div className="fixed inset-0 z-50 bg-black/40 lg:hidden" />
    <div className="fixed inset-0 z-50 flex w-screen items-center justify-center shadow-[0px_-3px_12px_0px_#00000024] lg:inset-x-0 lg:top-auto lg:bottom-0 lg:bg-white">
      <div className="flex max-w-[95%] flex-1 flex-col items-center justify-between gap-4 rounded border border-stone-500 bg-stone-200 px-4 py-6 text-stone-600 sm:gap-8 md:max-w-[75%] lg:max-w-[95%] lg:flex-row lg:border-none lg:bg-white lg:p-4">
        <CookieBannerText onDecline={onDecline} />
        <div className="flex w-full shrink-0 flex-col gap-3 md:w-auto md:flex-row md:justify-center lg:w-auto lg:flex-col xl:flex-row xl:justify-end">
          <button
            type="button"
            onClick={onSettings}
            className={`${buttonBase} border border-brand-500 bg-white text-brand-500 hover:bg-brand-500 hover:text-white`}
          >
            Paramétrer
          </button>
          <button
            type="button"
            onClick={onAccept}
            className={`${buttonBase} bg-brand-500 text-white hover:bg-white hover:text-brand-500 hover:shadow-lg`}
          >
            Accepter &amp; Fermer
          </button>
        </div>
      </div>
    </div>
  </>
)

export default CookieBanner
