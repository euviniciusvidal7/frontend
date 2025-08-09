export default function Loader({ label = 'Carregando...' }: { label?: string }) {
  return (
    <div className="flex items-center justify-center py-8">
      <div className="flex items-center gap-3 text-gray-600 dark:text-gray-300">
        <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600" />
        <span className="text-sm">{label}</span>
      </div>
    </div>
  )
}


