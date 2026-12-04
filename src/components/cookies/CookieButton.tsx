import { asset } from '../../utils/asset'

const CookieButton = ({ onClick }: { onClick: () => void }) => (
  <button
    type="button"
    onClick={onClick}
    aria-label="Paramètres des cookies"
    className="fixed bottom-2 left-2 z-50 flex h-10 w-10 items-center justify-center rounded-full bg-brand-500 duration-300 ease-linear hover:border hover:border-brand-500 hover:bg-white lg:bottom-4 lg:left-4"
  >
    <img src={asset('/cookie.svg')} alt="" className="h-5 w-5" />
  </button>
)

export default CookieButton
