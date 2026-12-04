type Props = { label: string; info: string; link: string; enabled: boolean; onToggle: () => void }

const CookieOptionRow = ({ label, info, link, enabled, onToggle }: Props) => (
  <article className="flex flex-col gap-y-1">
    <div className="flex items-center justify-between">
      <h3 className="text-[15px] font-bold">{label}</h3>
      <button
        type="button"
        role="switch"
        aria-checked={enabled}
        aria-label={label}
        onClick={onToggle}
        className={`flex h-8 w-14 items-center rounded-3xl border-[3px] border-gray-300 p-0.5 ${
          enabled ? 'justify-end bg-brand-500' : 'justify-start bg-gray-500'
        }`}
      >
        <span className="h-6 w-6 rounded-full bg-white" />
      </button>
    </div>
    <p className="w-3/4 lg:w-full">
      <a href={link} target="_blank" rel="noreferrer">
        ⓘ {info}
      </a>
    </p>
  </article>
)

export default CookieOptionRow
