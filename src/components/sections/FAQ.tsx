'use client'

import { motion } from 'framer-motion'
import { useTranslations } from 'next-intl'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger
} from '@/components/ui/accordion'
import { SectionWrapper, SectionHeader } from '@/components/shared/SectionWrapper'
import { useScrollAnimation } from '@/hooks/useScrollAnimation'

export default function FAQ() {
  const t = useTranslations('faq')
  const { ref, isVisible } = useScrollAnimation()

  const items = Array.from({ length: 6 }, (_, i) => ({
    question: t(`items.${i}.question`),
    answer: t(`items.${i}.answer`)
  }))

  return (
    <SectionWrapper id="faq">
      <SectionHeader
        badge={t('badge')}
        title={t('title')}
        titleAccent={t('titleAccent')}
        subtitle={t('subtitle')}
      />

      <motion.div
        ref={ref as React.RefObject<HTMLDivElement>}
        initial={{ opacity: 0, y: 30 }}
        animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
        className="mx-auto max-w-3xl"
      >
        <Accordion type="single" collapsible className="space-y-3">
          {items.map(({ question, answer }, i) => (
            <AccordionItem
              key={i}
              value={`item-${i}`}
              className="border border-white/8 rounded-xl bg-white/2 px-5 overflow-hidden data-[state=open]:bg-white/4 data-[state=open]:border-white/12 transition-all duration-200"
            >
              <AccordionTrigger className="text-left text-sm font-medium text-zinc-200 hover:text-zinc-100 py-5 hover:no-underline [&[data-state=open]]:text-indigo-300 transition-colors duration-200">
                {question}
              </AccordionTrigger>
              <AccordionContent className="text-sm text-zinc-400 leading-relaxed pb-5 pt-0">
                {answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </motion.div>
    </SectionWrapper>
  )
}
