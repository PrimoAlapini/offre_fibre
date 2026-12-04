import { nextSteps } from '../../data/rdv'
import CallInfo, { type Appointment } from './CallInfo'

type Props = { phone?: string; appointment: Appointment }

const NextSteps = ({ phone, appointment }: Props) => (
  <div className="w-full text-center">
    <h3 className="font-[roboto] text-2xl text-primaryMeta md:text-[29.5px]">Prochaines étapes</h3>
    <CallInfo phone={phone} appointment={appointment} />
    <div className="mt-4 w-full rounded-xl border-2 border-secondaryMeta px-6 py-5 text-left">
      <div className="space-y-5">
        {nextSteps.map((step) => (
          <div key={step.num} className="flex gap-3">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-primaryMeta text-sm font-bold text-white">
              {step.num}
            </span>
            <div>
              <p className="text-[15px] font-bold text-primaryMeta md:text-base">{step.title}</p>
              <p className="mt-1 text-[14px] leading-relaxed text-gray-500 md:text-sm">
                {step.text}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
)

export default NextSteps
