import { cn } from '@/lib/utils'

interface SectionWrapperProps {
  children: React.ReactNode
  id?: string
  className?: string
  containerClassName?: string
  noPadding?: boolean
}

export function SectionWrapper({
  children,
  id,
  className,
  containerClassName,
  noPadding = false
}: SectionWrapperProps) {
  return (
    <section
      id={id}
      className={cn('relative overflow-hidden', !noPadding && 'py-24 md:py-32', className)}
    >
      <div className={cn('relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8', containerClassName)}>
        {children}
      </div>
    </section>
  )
}

export function SectionHeader({
  badge,
  title,
  titleAccent,
  subtitle,
  centered = true,
  className
}: {
  badge?: string
  title: string
  titleAccent?: string
  subtitle?: string
  centered?: boolean
  className?: string
}) {
  return (
    <div className={cn('mb-16', centered && 'text-center', className)}>
      {badge && (
        <div className={cn('mb-4', centered && 'flex justify-center')}>
          <span className="section-badge">{badge}</span>
        </div>
      )}
      <h2 className="heading-section text-3xl sm:text-4xl md:text-5xl text-zinc-100 mb-4">
        {title}{' '}
        {titleAccent && (
          <span className="gradient-text">{titleAccent}</span>
        )}
      </h2>
      {subtitle && (
        <p className={cn('text-lg text-zinc-400 leading-relaxed', centered && 'max-w-2xl mx-auto')}>
          {subtitle}
        </p>
      )}
    </div>
  )
}
