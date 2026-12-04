import type { InputHTMLAttributes } from 'react'

type Props = InputHTMLAttributes<HTMLInputElement> & { invalid?: boolean }

const TextInput = ({ invalid, className = '', ...rest }: Props) => (
  <input
    className={`w-full rounded-lg border px-4 py-3.5 text-xl text-gray-800 outline-none transition-colors placeholder:text-gray-400 md:text-base ${
      invalid ? 'border-red-400 bg-red-50' : 'border-gray-200 bg-white focus:border-brand-500'
    } ${className}`}
    {...rest}
  />
)

export default TextInput
