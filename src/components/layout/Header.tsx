'use client'

import { useState } from 'react'
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { Menu, X } from 'lucide-react'
import { LogoMark } from '@/components/shared/LogoMark'
import { Link } from '@/i18n/navigation'
import { LanguageSwitcher } from '@/components/shared/LanguageSwitcher'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const navLinks = [
  { href: '#services', key: 'services' },
  { href: '#process', key: 'process' },
  { href: '#portfolio', key: 'portfolio' },
  { href: '#faq', key: 'faq' }
] as const

export default function Header() {
  const t = useTranslations('nav')
  const [isOpen, setIsOpen] = useState(false)
  const { scrollY } = useScroll()

  const headerBg = useTransform(
    scrollY,
    [0, 80],
    ['rgba(8,8,10,0)', 'rgba(8,8,10,0.88)']
  )
  const headerBlur = useTransform(scrollY, [0, 80], [0, 16])
  const borderOpacity = useTransform(scrollY, [0, 80], [0, 0.08])

  const scrollToSection = (href: string) => {
    setIsOpen(false)
    if (href.startsWith('#')) {
      const el = document.querySelector(href)
      el?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <motion.header
      style={{ backgroundColor: headerBg }}
      className="fixed top-0 left-0 right-0 z-50"
    >
      <motion.div
        style={{
          backdropFilter: useTransform(headerBlur, (v) => `blur(${v}px)`),
          WebkitBackdropFilter: useTransform(headerBlur, (v) => `blur(${v}px)`),
          borderBottomColor: useTransform(borderOpacity, (v) => `rgba(255,255,255,${v})`),
          borderBottomWidth: '1px',
          borderBottomStyle: 'solid'
        }}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2.5 group">
              <LogoMark size={36} />
              <span className="font-semibold text-zinc-100 tracking-tight">
                web<span className="gradient-text">dev</span>
              </span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-6" aria-label="Main navigation">
              {navLinks.map(({ href, key }) => (
                <button
                  key={key}
                  onClick={() => scrollToSection(href)}
                  className="text-sm text-zinc-400 hover:text-zinc-100 transition-colors duration-200 cursor-pointer"
                >
                  {t(key)}
                </button>
              ))}
            </nav>

            {/* Desktop Right */}
            <div className="hidden md:flex items-center gap-3">
              <LanguageSwitcher />
              <Button
                onClick={() => scrollToSection('#contact')}
                className="bg-linear-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white border-0 btn-glow text-sm h-9 px-4"
              >
                {t('getQuote')}
              </Button>
            </div>

            {/* Mobile menu toggle */}
            <button
              className="md:hidden flex items-center justify-center h-9 w-9 rounded-lg border border-white/10 bg-white/5 text-zinc-400 hover:text-zinc-100 transition-colors"
              onClick={() => setIsOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={isOpen}
            >
              {isOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </motion.div>

      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="md:hidden overflow-hidden"
            style={{
              background: 'rgba(8,8,10,0.96)',
              backdropFilter: 'blur(20px)',
              borderBottom: '1px solid rgba(255,255,255,0.08)'
            }}
          >
            <div className="px-4 py-6 flex flex-col gap-4">
              <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
                {navLinks.map(({ href, key }) => (
                  <button
                    key={key}
                    onClick={() => scrollToSection(href)}
                    className={cn(
                      'text-left text-sm py-2.5 px-3 rounded-lg text-zinc-300',
                      'hover:text-zinc-100 hover:bg-white/5 transition-colors duration-200 cursor-pointer'
                    )}
                  >
                    {t(key)}
                  </button>
                ))}
              </nav>
              <div className="flex items-center justify-between pt-2 border-t border-white/8">
                <LanguageSwitcher />
                <Button
                  onClick={() => scrollToSection('#contact')}
                  size="sm"
                  className="bg-linear-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white border-0"
                >
                  {t('getQuote')}
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
