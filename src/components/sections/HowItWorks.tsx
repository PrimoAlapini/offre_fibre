import { steps } from '../../data/steps'

const HowItWorks = () => (
  <section className="bg-primaryMeta px-4 py-14 md:px-6">
    <h2 className="text-center text-2xl font-extrabold uppercase tracking-wide text-white md:text-3xl">
      Comment ça marche ?
    </h2>
    <div className="mx-auto mt-10 grid max-w-5xl gap-6 px-4 md:grid-cols-3 md:px-0">
      {steps.map((step) => (
        <div
          key={step.num}
          className="relative flex flex-col items-center gap-5 rounded-2xl border border-gray-100 bg-white px-7 py-10 text-center shadow-md transition hover:shadow-lg"
        >
          <span className="absolute right-4 top-4 text-[13px] font-bold tracking-widest text-secondaryMeta/40">
            {step.num}
          </span>
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-primaryMeta/5">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-8 w-8 text-secondaryMeta"
            >
              {step.icon}
            </svg>
          </span>
          <p className="text-lg font-bold text-primaryMeta">{step.title}</p>
          <p className="text-[17px] leading-relaxed text-gray-500 md:text-[15px]">
            {step.description}
          </p>
        </div>
      ))}
    </div>
  </section>
)

export default HowItWorks
