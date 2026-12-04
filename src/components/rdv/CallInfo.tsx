import { formatAppointment, isCallCenterOpen } from '../../utils/slots'

export type Appointment = { date: Date; time: string } | null
type Props = { phone?: string; appointment: Appointment }

const Phone = ({ phone, tone }: { phone?: string; tone: string }) =>
  phone ? (
    <>
      {' sur le '}
      <span className={`font-semibold ${tone}`}>{phone}</span>
    </>
  ) : null

const When = ({ appointment }: { appointment: Appointment }) =>
  appointment ? (
    <>
      {' '}
      <strong className="text-secondaryMeta">
        {formatAppointment(appointment.date, appointment.time)}
      </strong>
    </>
  ) : null

const CallMessage = ({ phone, appointment }: Props) => {
  if (!isCallCenterOpen())
    return (
      <p>
        Notre centre d'appels est actuellement fermé. Un conseiller va vous appeler{' '}
        {appointment ? '' : 'demain avant midi'}
        <Phone phone={phone} tone="text-secondaryMeta" />
        <When appointment={appointment} />.
      </p>
    )
  if (appointment)
    return (
      <p>
        Un conseiller exclusif va vous appeler
        <Phone phone={phone} tone="text-primaryMeta" />
        <When appointment={appointment} />.
      </p>
    )
  return (
    <p>
      Un conseiller va vous appeler dans les prochaines minutes
      <Phone phone={phone} tone="text-secondaryMeta" />.
    </p>
  )
}

const CallInfo = (props: Props) => (
  <div className="mt-6 w-full rounded-xl bg-secondaryMeta/10 px-5 py-4">
    <div className="flex items-center gap-3 text-left text-[15px] leading-relaxed text-gray-800">
      <span className="text-lg">📞</span>
      <CallMessage {...props} />
    </div>
  </div>
)

export default CallInfo
