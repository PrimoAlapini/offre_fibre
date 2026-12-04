import { features } from '../../data/features'
import FeatureCard from './FeatureCard'

const WhyUs = () => (
  <section className="mx-auto w-full max-w-[1200px] px-4 py-14 md:px-6">
    <p className="text-center text-sm font-bold uppercase tracking-widest text-secondaryMeta">
      Pourquoi nous choisir
    </p>
    <h2 className="mt-2 text-center text-[26px] font-bold text-primaryMeta lg:text-[34px]">
      Des offres adaptées à vos besoins réels
    </h2>
    <p className="mx-auto mt-3 max-w-2xl text-center text-lg text-gray-600 md:text-base">
      Nous analysons votre situation pour vous proposer uniquement les offres qui vous
      correspondent vraiment.
    </p>
    <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
      {features.map((feature) => (
        <FeatureCard key={feature.title} feature={feature} />
      ))}
    </div>
  </section>
)

export default WhyUs
