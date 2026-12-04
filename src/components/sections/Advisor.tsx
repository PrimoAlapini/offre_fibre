import type { ReactNode } from 'react'
import { openingHours } from '../../utils/serviceHours'
import { CheckIcon } from '../ui/Icons'
import AdvisorStatus from './AdvisorStatus'
import { asset } from '../../utils/asset'

const Point = ({ children }: { children: ReactNode }) => (
  <li className="flex items-start gap-3 text-gray-800">
    <CheckIcon className="mt-0.5 h-5 w-5 flex-shrink-0 text-teal-600" />
    <span className="text-lg md:text-[16px]">{children}</span>
  </li>
)

const Strong = ({ children }: { children: ReactNode }) => (
  <strong className="text-primaryMeta">{children}</strong>
)

const Advisor = () => (
  <section className="mx-auto w-full max-w-[1200px]">
    <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:px-8">
      <div className="mx-auto flex flex-col gap-6 md:w-auto md:px-0">
        <div>
          <h3 className="text-[26px] font-bold text-primaryMeta lg:text-[32px]">
            Un conseiller vous accompagne
          </h3>
          <p className="mt-2 text-lg text-gray-600 md:text-base">
            Nous vérifions la disponibilité des opérateurs à votre adresse et nous trouvons les
            forfaits correspondant à vos besoins. Une fois la bonne offre choisie, nous nous
            occupons des démarches d'abonnement et de changement d'opérateur.
          </p>
        </div>
        <ul className="flex flex-col gap-4">
          <Point>
            Comparez les <Strong>meilleures offres</Strong> avec un conseiller.
          </Point>
          <Point>
            <Strong>Service gratuit</Strong> {openingHours()}
          </Point>
          <Point>
            Jusqu'à <Strong>456 €/an d'économies</Strong> sur vos abonnements*
          </Point>
        </ul>
        <AdvisorStatus />
      </div>
      <div className="w-full">
        <img
          src={asset('/men-call.jpeg')}
          alt="Téléconseiller"
          width="550"
          height="400"
          loading="lazy"
          className="h-[70vw] w-full rounded-xl object-cover md:h-auto lg:h-full lg:max-h-[450px]"
        />
      </div>
    </div>
  </section>
)

export default Advisor
