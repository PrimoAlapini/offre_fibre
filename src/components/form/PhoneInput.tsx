type Props = { value: string; onChange: (value: string) => void; invalid: boolean }

const PhoneIcon = () => (
  <svg
    className="h-5 w-5"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M6.6 10.8a15.5 15.5 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.6 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.2a1 1 0 0 1 1 1c0 1.25.2 2.46.6 3.6a1 1 0 0 1-.25 1Z" />
  </svg>
)

const PhoneInput = ({ value, onChange, invalid }: Props) => (
  <div
    className={`flex items-center gap-3 rounded-lg border px-4 transition-colors ${
      invalid ? 'border-red-400 bg-red-50' : 'border-gray-300 bg-white focus-within:border-brand-500'
    }`}
  >
    <span className="shrink-0 text-gray-400">
      <PhoneIcon />
    </span>
    <input
      type="tel"
      inputMode="tel"
      name="phone"
      autoComplete="tel"
      placeholder="Numéro de téléphone"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full bg-transparent py-4 text-lg text-gray-800 outline-none placeholder:text-gray-400 md:text-base"
    />
  </div>
)

export default PhoneInput
