import { ReactNode } from 'react'

export default function Empty({
  icon,
  title = 'Sem dados',
  description,
}: {
  icon?: ReactNode
  title?: string
  description?: string
}) {
  return (
    <div className="text-center py-10 text-gray-500">
      {icon && <div className="mx-auto mb-2 w-10 h-10 text-gray-400">{icon}</div>}
      <div className="text-sm font-medium">{title}</div>
      {description && <div className="text-xs mt-1">{description}</div>}
    </div>
  )
}


