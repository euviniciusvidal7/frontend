import { ReactNode } from 'react'
import { cn } from '@/lib/utils'

export default function SectionCard({
  title,
  right,
  children,
  className,
}: {
  title: string
  right?: ReactNode
  children: ReactNode
  className?: string
}) {
  return (
    <section className={cn('bg-gray-900/80 glass rounded-xl p-5 elevation-2', className)}>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-sm font-semibold tracking-wide text-gray-100">{title}</h2>
        {right}
      </div>
      <div>{children}</div>
    </section>
  )
}


