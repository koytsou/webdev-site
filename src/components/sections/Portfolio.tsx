'use client'

import { motion } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { Clock, ArrowRight } from 'lucide-react'
import { SectionWrapper, SectionHeader } from '@/components/shared/SectionWrapper'
import { GlassCard } from '@/components/shared/GlassCard'
import { Button } from '@/components/ui/button'
import { useScrollAnimation } from '@/hooks/useScrollAnimation'

const mockGradients = [
  'from-indigo-900/60 via-violet-900/40 to-purple-900/60',
  'from-blue-900/60 via-indigo-900/40 to-violet-900/60',
  'from-violet-900/60 via-purple-900/40 to-indigo-900/60'
]

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } }
}
const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] } }
}

export default function Portfolio() {
  const t = useTranslations('portfolio')
  const { ref, isVisible } = useScrollAnimation()

  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <SectionWrapper id="portfolio">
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
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-12"
      >
        {mockGradients.map((gradient, i) => (
          <motion.div key={i} variants={cardVariants}>
            <GlassCard className="overflow-hidden group">
              {/* Mock browser chrome */}
              <div className="bg-surface-2 px-3 py-2 flex items-center gap-2 border-b border-white/6">
                <div className="flex gap-1.5">
                  <div className="h-2.5 w-2.5 rounded-full bg-red-500/60" />
                  <div className="h-2.5 w-2.5 rounded-full bg-yellow-500/60" />
                  <div className="h-2.5 w-2.5 rounded-full bg-green-500/60" />
                </div>
                <div className="flex-1 mx-2 h-4 rounded bg-white/5 text-[10px] text-zinc-600 flex items-center px-2">
                  webproject{i + 1}.gr
                </div>
              </div>

              {/* Preview area */}
              <div
                className={`h-44 bg-gradient-to-br ${gradient} relative overflow-hidden flex items-center justify-center transition-transform duration-500 group-hover:scale-[1.02]`}
              >
                <div className="absolute inset-0 dot-pattern opacity-10" />
                <div className="text-center z-10">
                  <Clock className="h-8 w-8 text-indigo-300/60 mx-auto mb-2" />
                  <span className="section-badge text-xs">
                    {t('placeholder')}
                  </span>
                </div>
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </motion.div>

      {/* CTA */}
      <div className="text-center">
        <Button
          onClick={() => scrollTo('#contact')}
          variant="outline"
          size="lg"
          className="border-indigo-500/30 bg-indigo-600/10 text-indigo-300 hover:bg-indigo-600/20 hover:border-indigo-400/50 hover:text-indigo-200 group"
        >
          {t('cta')}
          <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Button>
      </div>
    </SectionWrapper>
  )
}
