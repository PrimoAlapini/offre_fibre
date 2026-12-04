import { recommendation } from '../../data/rdv'
import { ArrowRightIcon } from '../ui/RdvIcons'

const Recommended = () => (
  <div className="w-full text-center">
    <p className="mb-3 text-2xl font-bold text-brand-500 md:text-3xl">Recommandé pour vous</p>
    <a
      href={recommendation.link}
      target="_blank"
      rel="noopener noreferrer"
      className="block overflow-hidden rounded-xl border border-gray-200 bg-white text-left shadow-sm transition hover:shadow-md"
    >
      <img
        src={recommendation.image}
        alt=""
        className="h-48 w-full object-cover object-center md:h-56"
      />
      <div className="p-5">
        <p className="text-[16px] font-bold text-brand-600 md:text-[17px]">{recommendation.title}</p>
        <p className="mt-1.5 text-[14px] leading-relaxed text-gray-500">{recommendation.text}</p>
        <span className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-brand-500 px-5 py-2.5 text-[14px] font-semibold text-white transition hover:brightness-110">
          Découvrir
          <ArrowRightIcon />
        </span>
      </div>
    </a>
  </div>
)

export default Recommended
