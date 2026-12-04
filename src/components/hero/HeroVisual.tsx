import { heroBadges } from '../../data/partners'
import DealsCard from './DealsCard'
import { asset } from '../../utils/asset'

const HeroVisual = () => (
  <div className="relative min-h-[320px] overflow-hidden sm:min-h-[360px] md:min-h-0 md:rounded-2xl">
    <img
      src={asset('/two_girls_react.png')}
      alt="Famille profitant de sa box internet"
      className="absolute inset-0 h-full w-full object-cover"
      loading="eager"
    />
    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/40 to-black/20" />
    <div className="relative flex h-full flex-col gap-4 p-6 md:p-8 lg:gap-8">
      <div>
        <h1 className="text-center text-3xl font-bold text-white md:text-left lg:text-4xl 2xl:text-[40px]">
          Economisez <span className="text-secondaryMeta">jusqu'à 370€</span> sur vos abonnements
        </h1>
        <p className="mt-4 text-center text-lg text-white/90 md:text-left md:text-base">
          Demande rapide et sans engagement
        </p>
        <div className="mt-5 flex flex-nowrap items-center justify-center gap-1.5 sm:gap-2 md:hidden">
          {heroBadges.map((badge) => (
            <span
              key={badge}
              className="whitespace-nowrap rounded-full bg-white/20 px-3 py-1.5 text-xs font-bold text-white backdrop-blur-sm sm:px-4 sm:text-sm"
            >
              {badge}
            </span>
          ))}
        </div>
      </div>
      <DealsCard />
    </div>
  </div>
)

export default HeroVisual
