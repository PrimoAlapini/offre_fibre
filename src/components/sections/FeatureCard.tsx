import { useStartFunnel } from '../../context/funnelContext'
import type { Feature } from '../../data/features'
import { CheckIcon } from '../ui/Icons'

const FeatureCard = ({ feature }: { feature: Feature }) => {
  const start = useStartFunnel()

  return (
    <div className="flex flex-col items-center rounded-2xl border border-gray-200 bg-white p-6 text-center shadow-sm">
      <div className="mb-4">{feature.icon}</div>
      <h3 className="text-lg font-bold text-primaryMeta">{feature.title}</h3>
      <p className="mt-1 text-base text-gray-600 md:text-sm">{feature.desc}</p>
      <ul className="mt-4 flex flex-col items-center gap-1.5">
        {feature.checks.map((check) => (
          <li key={check} className="flex items-center gap-2 text-base text-gray-800 md:text-sm">
            <CheckIcon className="h-4 w-4 shrink-0 text-secondaryMeta" />
            {check}
          </li>
        ))}
      </ul>
      <button
        type="button"
        onClick={start}
        className="mt-6 rounded-full bg-secondaryMeta px-6 py-2.5 text-lg font-semibold text-white shadow transition hover:bg-secondaryMeta/80 active:scale-[.98] md:text-sm"
      >
        En savoir plus
      </button>
    </div>
  )
}

export default FeatureCard
