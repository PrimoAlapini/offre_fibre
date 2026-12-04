import { useState } from 'react'
import { faq } from '../../data/faq'

const Faq = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const toggle = (i: number) => setOpenIndex((prev) => (prev === i ? null : i))

  return (
    <section className="w-full bg-primaryMeta py-14">
      <div className="mx-auto w-full max-w-3xl px-4 md:px-6">
        <h2 className="text-center text-2xl font-extrabold text-white md:text-3xl">
          Questions fréquentes
        </h2>
        <div className="mt-8 flex flex-col gap-3">
          {faq.map((item, i) => (
            <div key={item.question} className="rounded-xl bg-white shadow-sm">
              <button
                type="button"
                onClick={() => toggle(i)}
                aria-expanded={openIndex === i}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-[18px] font-medium text-gray-900 md:text-[17px]"
              >
                {item.question}
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xl font-bold leading-none text-secondaryMeta">
                  {openIndex === i ? '−' : '+'}
                </span>
              </button>
              {openIndex === i && (
                <div className="px-5 pb-4 text-[16px] leading-relaxed text-gray-800 md:text-[15px]">
                  {item.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Faq
