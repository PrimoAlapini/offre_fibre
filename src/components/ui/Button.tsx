import type { ButtonHTMLAttributes } from 'react'

type Props = ButtonHTMLAttributes<HTMLButtonElement>

const Button = ({ className = '', children, type = 'button', ...rest }: Props) => (
  <button
    type={type}
    className={`inline-flex items-center justify-center gap-2 rounded-lg bg-secondaryMeta px-8 py-4 font-bold transition-opacity hover:opacity-90 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40 ${className}`}
    {...rest}
  >
    {children}
  </button>
)

export default Button
