const Loader = ({ label }: { label: string }) => (
  <div className="text-center">
    <div className="mx-auto flex flex-col items-center gap-10 pt-6">
      <div className="h-10 w-10 animate-spin rounded-full border-[3px] border-brand-500 border-t-transparent" />
      <p className="text-[17px] font-medium text-gray-600 lg:text-sm">{label}</p>
    </div>
  </div>
)

export default Loader
