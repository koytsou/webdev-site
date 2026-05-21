'use client'

import { motion } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { Palette, Rocket, MessageCircle, Smartphone, TrendingUp, Shield } from 'lucide-react'
import { SectionWrapper, SectionHeader } from '@/components/shared/SectionWrapper'
import { useScrollAnimation } from '@/hooks/useScrollAnimation'

const icons = [Palette, Rocket, MessageCircle, Smartphone, TrendingUp, Shield]

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07 } }
}
const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] } }
}

export default function WhyChooseMe() {
  const t = useTranslations('whyChooseMe')
  const { ref, isVisible } = useScrollAnimation()

  const features = Array.from({ length: 6 }, (_, i) => ({
    title: t(`features.${i}.title`),
    description: t(`features.${i}.description`),
    Icon: icons[i]
  }))

  return (
    <SectionWrapper id="why" className="bg-surface-1">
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
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {features.map(({ title, description, Icon }, i) => (
          <motion.div
            key={i}
            variants={itemVariants}
            className="flex items-start gap-4 p-5 rounded-xl border border-white/6 bg-white/2 hover:bg-white/5 hover:border-white/10 transition-all duration-300 group"
          >
            <div className="flex-shrink-0 flex h-10 w-10 items-center justify-center rounded-lg border border-indigo-500/20 bg-indigo-600/10 group-hover:bg-indigo-600/20 group-hover:border-indigo-500/30 transition-all duration-300">
              <Icon className="h-5 w-5 text-indigo-400" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-zinc-100 mb-1">{title}</h3>
              <p className="text-sm text-zinc-400 leading-relaxed">{description}</p>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </SectionWrapper>
  )
}
