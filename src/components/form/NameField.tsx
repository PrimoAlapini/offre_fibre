import type { InputHTMLAttributes } from 'react'

type Props = InputHTMLAttributes<HTMLInputElement> & { error: string | null }

const NameField = ({ error, ...rest }: Props) => (
  <div>
    <input
      type="text"
      className={`w-full rounded-lg border bg-white px-4 py-4 text-lg text-gray-800 outline-none transition-colors placeholder:text-gray-400 md:text-base ${
        error ? 'border-red-400 bg-red-50' : 'border-gray-300 focus:border-brand-500'
      }`}
      {...rest}
    />
    {error && <p className="mt-1 text-sm text-red-500 md:text-xs">{error}</p>}
  </div>
)

export default NameField
