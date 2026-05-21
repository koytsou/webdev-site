'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { ArrowRight, ChevronDown } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { AnimatedCounter } from '@/components/shared/AnimatedCounter'

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } }
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] } }
}

export default function Hero() {
  const t = useTranslations('hero')
  const { scrollY } = useScroll()
  const glowY = useTransform(scrollY, [0, 500], [0, 80])

  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden pt-20">
      {/* Parallax glow layer */}
      <motion.div
        style={{ y: glowY }}
        className="pointer-events-none absolute inset-0 z-0"
        aria-hidden="true"
      >
        {/* Large primary orb */}
        <motion.div
          animate={{ scale: [1, 1.08, 1], opacity: [0.12, 0.18, 0.12] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[800px] w-[800px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(79,70,229,0.5) 0%, transparent 70%)',
            filter: 'blur(100px)'
          }}
        />
        {/* Secondary orb */}
        <motion.div
          animate={{ scale: [1, 1.05, 1], x: [0, 30, 0], opacity: [0.08, 0.14, 0.08] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
          className="absolute top-10 right-10 h-[400px] w-[400px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(124,58,237,0.5) 0%, transparent 70%)',
            filter: 'blur(80px)'
          }}
        />
        {/* Bottom accent orb */}
        <motion.div
          animate={{ scale: [1, 1.1, 1], y: [0, -20, 0], opacity: [0.06, 0.1, 0.06] }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut', delay: 4 }}
          className="absolute bottom-0 left-1/4 h-[300px] w-[300px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(99,102,241,0.4) 0%, transparent 70%)',
            filter: 'blur(60px)'
          }}
        />
      </motion.div>

      {/* Grid dot pattern */}
      <div className="pointer-events-none absolute inset-0 dot-pattern opacity-[0.04]" aria-hidden="true" />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Badge */}
          <motion.div variants={itemVariants} className="mb-8 flex justify-center">
            <span className="section-badge">
              <span className="pulse-dot" aria-hidden="true" />
              {t('badge')}
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={itemVariants}
            className="heading-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-zinc-100 mb-6"
          >
            {t('headline')}{' '}
            <span className="gradient-text-animated block sm:inline">{t('headlineAccent')}</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            variants={itemVariants}
            className="text-lg sm:text-xl text-zinc-400 leading-relaxed mb-10 max-w-2xl mx-auto"
          >
            {t('subheadline')}
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Button
              onClick={() => scrollTo('#contact')}
              size="lg"
              className="bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white border-0 btn-glow h-12 px-8 text-base font-medium group"
            >
              {t('ctaPrimary')}
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button
              onClick={() => scrollTo('#services')}
              variant="outline"
              size="lg"
              className="border-white/10 bg-white/5 text-zinc-200 hover:bg-white/10 hover:border-white/20 hover:text-white h-12 px-8 text-base font-medium"
            >
              {t('ctaSecondary')}
            </Button>
          </motion.div>

          {/* Stats */}
          <motion.div
            variants={itemVariants}
            className="mt-20 grid grid-cols-3 gap-8 md:gap-16 max-w-lg mx-auto"
          >
            <AnimatedCounter
              value={t('stats.projectsNum')}
              label={t('stats.projects')}
            />
            <AnimatedCounter
              value={t('stats.experienceNum')}
              label={t('stats.experience')}
            />
            <AnimatedCounter
              value={t('stats.satisfactionNum')}
              label={t('stats.satisfaction')}
            />
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 0.8 }}
          onClick={() => scrollTo('#services')}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-zinc-500 hover:text-zinc-300 transition-colors cursor-pointer"
          aria-label="Scroll down"
        >
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ChevronDown className="h-5 w-5" />
          </motion.div>
        </motion.button>
      </div>
    </section>
  )
}
