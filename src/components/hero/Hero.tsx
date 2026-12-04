import OfferTypeStep from '../form/OfferTypeStep'
import { MobileDeals } from './DealsCard'
import HeroVisual from './HeroVisual'

type Props = { onSelectOffer: () => void }

const Hero = ({ onSelectOffer }: Props) => (
  <main className="flex flex-1 items-start justify-center pb-10 md:px-6 md:pt-12">
    <div className="grid w-full max-w-6xl grid-cols-1 md:grid-cols-2 md:gap-8">
      <HeroVisual />
      <div className="relative z-10 -mt-20 rounded-t-3xl bg-white p-6 shadow-lg md:mt-0 md:flex md:flex-col md:justify-center md:rounded-2xl md:p-8">
        <OfferTypeStep onNext={onSelectOffer} />
      </div>
      <MobileDeals />
    </div>
  </main>
)

export default Hero
