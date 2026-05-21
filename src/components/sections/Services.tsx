'use client'

import { motion } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { Globe, Zap, ShoppingCart, RefreshCw, Search, Headphones } from 'lucide-react'
import { SectionWrapper, SectionHeader } from '@/components/shared/SectionWrapper'
import { GlassCard } from '@/components/shared/GlassCard'
import { useScrollAnimation } from '@/hooks/useScrollAnimation'

const icons = [Globe, Zap, ShoppingCart, RefreshCw, Search, Headphones]

const iconGradients = [
  'from-indigo-600 to-violet-600',
  'from-violet-600 to-purple-600',
  'from-indigo-600 to-blue-600',
  'from-blue-600 to-indigo-600',
  'from-violet-600 to-indigo-600',
  'from-purple-600 to-violet-600'
]

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } }
}

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] } }
}

export default function Services() {
  const t = useTranslations('services')
  const { ref, isVisible } = useScrollAnimation()

  const items = Array.from({ length: 6 }, (_, i) => ({
    title: t(`items.${i}.title`),
    description: t(`items.${i}.description`),
    Icon: icons[i],
    gradient: iconGradients[i]
  }))

  return (
    <SectionWrapper id="services">
      <SectionHeader
        badge={t('badge')}
        title={t('title')}
        titleAccent={t('titleAccent')}
        subtitle={t('subtitle')}
      />

      <motion.div
        ref={ref as React.RefObject<HTMLDivElement>}
        variants={containerVariants}
        initial="hidden"
        animate={isVisible ? 'visible' : 'hidden'}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
      >
        {items.map(({ title, description, Icon, gradient }, index) => (
          <motion.div key={index} variants={cardVariants}>
            <GlassCard
              hover
              className="p-6 h-full flex flex-col gap-4 group"
            >
              {/* Icon box */}
              <div
                className={`flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${gradient} shadow-lg transition-transform duration-300 group-hover:scale-110`}
              >
                <Icon className="h-5 w-5 text-white" />
              </div>

              <div className="flex-1">
                <h3 className="text-base font-semibold text-zinc-100 mb-2">{title}</h3>
                <p className="text-sm text-zinc-400 leading-relaxed">{description}</p>
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </motion.div>
    </SectionWrapper>
  )
}
