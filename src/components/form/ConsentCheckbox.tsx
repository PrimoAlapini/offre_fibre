type Props = { checked: boolean; onChange: (checked: boolean) => void; partners: string }

const ConsentCheckbox = ({ checked, onChange, partners }: Props) => (
  <label className="mt-1 flex cursor-pointer items-start gap-3 px-2 py-1">
    <input
      type="checkbox"
      checked={checked}
      onChange={(e) => onChange(e.target.checked)}
      className="mt-0.5 h-7 w-7 shrink-0 accent-brand-500"
    />
    <span className="text-[18px] leading-6 text-[#19354f] md:text-[15px] md:leading-5">
      J'accepte que mes données soient transmises {partners},{' '}
      <button
        type="button"
        onClick={(e) => e.preventDefault()}
        className="whitespace-nowrap font-semibold text-brand-600"
      >
        (<span className="underline">choisir</span>)
      </button>
      , afin de recevoir une offre par téléphone.
    </span>
  </label>
)

export default ConsentCheckbox
