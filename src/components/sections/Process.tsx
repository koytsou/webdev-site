'use client'

import { motion } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { SectionWrapper, SectionHeader } from '@/components/shared/SectionWrapper'
import { useScrollAnimation } from '@/hooks/useScrollAnimation'
import { cn } from '@/lib/utils'

const stepVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] as [number, number, number, number], delay: i * 0.1 }
  })
}

export default function Process() {
  const t = useTranslations('process')
  const { ref, isVisible } = useScrollAnimation()

  const steps = Array.from({ length: 6 }, (_, i) => ({
    num: i + 1,
    title: t(`steps.${i}.title`),
    description: t(`steps.${i}.description`)
  }))

  return (
    <SectionWrapper id="process" className="bg-surface-1">
      <SectionHeader
        badge={t('badge')}
        title={t('title')}
        titleAccent={t('titleAccent')}
        subtitle={t('subtitle')}
      />

      <div
        ref={ref as React.RefObject<HTMLDivElement>}
        className="relative mx-auto max-w-3xl"
      >
        {/* Vertical line */}
        <div className="absolute left-6 top-0 bottom-0 w-px bg-white/6 md:left-1/2 md:-translate-x-1/2" aria-hidden="true">
          <motion.div
            initial={{ scaleY: 0 }}
            animate={isVisible ? { scaleY: 1 } : { scaleY: 0 }}
            transition={{ duration: 1.8, ease: 'easeOut' }}
            className="absolute inset-0"
            style={{
              originY: 0,
              background: 'linear-gradient(to bottom, rgba(99,102,241,0.8), rgba(124,58,237,0.3), transparent)'
            }}
          />
        </div>

        <div className="space-y-10">
          {steps.map(({ num, title, description }, i) => {
            const isRight = i % 2 === 0

            return (
              <motion.div
                key={num}
                custom={i}
                variants={stepVariants}
                initial="hidden"
                animate={isVisible ? 'visible' : 'hidden'}
                className={cn(
                  'flex gap-6 items-start',
                  'md:w-1/2',
                  isRight ? 'md:ml-0 md:pr-12' : 'md:ml-auto md:pl-12'
                )}
              >
                {/* Step number */}
                <div className="relative z-10 flex-shrink-0 flex h-12 w-12 items-center justify-center rounded-full border border-indigo-500/30 bg-gradient-to-br from-indigo-600/20 to-violet-600/20 backdrop-blur-sm">
                  <span className="text-sm font-bold gradient-text">{String(num).padStart(2, '0')}</span>
                </div>

                <div className="pt-2 pb-4">
                  <h3 className="text-base font-semibold text-zinc-100 mb-1.5">{title}</h3>
                  <p className="text-sm text-zinc-400 leading-relaxed">{description}</p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </SectionWrapper>
  )
}
