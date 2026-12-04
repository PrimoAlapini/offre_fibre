import { asset } from '../../utils/asset'

const CookieBannerText = ({ onDecline }: { onDecline: () => void }) => (
  <div className="flex flex-col gap-2.5">
    <div className="flex flex-col gap-2 lg:flex-row lg:items-center lg:justify-between">
      <div className="flex justify-end text-sm text-stone-600 duration-300 ease-linear hover:text-brand-500 lg:order-2 lg:text-[13px]">
        <button type="button" onClick={onDecline}>
          Continuer sans accepter &gt;
        </button>
      </div>
      <div className="flex flex-row items-center gap-1 font-bold text-brand-500 lg:text-sm">
        Nous respectons votre vie privée
        <img src={asset('/cookie.svg')} alt="" className="h-4 w-4" />
      </div>
    </div>
    <div className="text-sm leading-8 text-stone-700 lg:text-xs lg:leading-5">
      <strong>Afin de rendre votre expérience sur notre site unique et agréable,</strong> nous
      devons suivre son fonctionnement et en mesurer l'audience via des cookies techniques et
      statistiques. Grâce à votre accord en cliquant sur "Accepter", nous pouvons suivre les visites
      sur le site et nous pourrons vous proposer éventuellement des publicités ciblées.
      <p className="mt-1 lg:mt-0.5">
        Vous pouvez gérer vos préférences en cliquant sur{' '}
        <span className="font-medium text-brand-500">&lt;&lt; Paramètres des cookies &gt;&gt;</span>
        , et modifier votre choix, à tout moment.
      </p>
    </div>
  </div>
)

export default CookieBannerText
