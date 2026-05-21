import { getTranslations } from 'next-intl/server'
import { setRequestLocale } from 'next-intl/server'
import { Link } from '@/i18n/navigation'
import { ArrowLeft } from 'lucide-react'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'

type Props = {
  params: Promise<{ locale: string }>
}

export default async function PrivacyPage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale)
  const t = await getTranslations({ locale, namespace: 'privacy' })

  const date = new Date().toLocaleDateString(locale === 'el' ? 'el-GR' : 'en-GB', { dateStyle: 'long' })

  const sections = Array.from({ length: 5 }, (_, i) => ({
    title: t(`sections.${i}.title`),
    content: t(`sections.${i}.content`)
  }))

  return (
    <>
      <Header />
      <main className="min-h-screen pt-28 pb-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-zinc-200 transition-colors mb-10 group"
          >
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
            {t('backToHome')}
          </Link>

          <h1 className="heading-display text-3xl sm:text-4xl text-zinc-100 mb-3">{t('title')}</h1>
          <p className="text-sm text-zinc-500 mb-12">
            {t('lastUpdated')}: {date}
          </p>

          <p className="text-zinc-400 leading-relaxed mb-12">{t('intro')}</p>

          <div className="space-y-10">
            {sections.map(({ title, content }, i) => (
              <div key={i} className="border-t border-white/6 pt-8">
                <h2 className="text-lg font-semibold text-zinc-100 mb-3">{title}</h2>
                <p className="text-zinc-400 leading-relaxed">{content}</p>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
