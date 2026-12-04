const BackButton = ({ onClick }: { onClick: () => void }) => (
  <button
    type="button"
    onClick={onClick}
    className="flex items-center gap-1.5 rounded-lg border-2 border-gray-200 px-4 py-3.5 text-lg font-semibold text-gray-600 transition-colors hover:border-gray-300 hover:text-gray-800 md:text-base"
  >
    <svg
      className="h-4 w-4"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M19 12H5M12 5l-7 7 7 7" />
    </svg>
    Retour
  </button>
)

export default BackButton
