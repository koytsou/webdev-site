import type { Metadata } from 'next'
import { NextIntlClientProvider } from 'next-intl'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import { notFound } from 'next/navigation'
import { routing } from '@/i18n/routing'
import { Toaster } from '@/components/ui/sonner'

type Props = {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  setRequestLocale(locale)
  const t = await getTranslations({ locale, namespace: 'metadata' })
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://localhost:3000'

  return {
    title: t('title'),
    description: t('description'),
    metadataBase: new URL(siteUrl),
    icons: {
      icon: '/favicon.svg',
      shortcut: '/favicon.svg',
      apple: '/favicon.svg'
    },
    alternates: {
      canonical: `/${locale}`,
      languages: { el: '/el', en: '/en' }
    },
    openGraph: {
      title: t('title'),
      description: t('description'),
      url: `/${locale}`,
      siteName: 'WebDev Agency',
      locale: locale === 'el' ? 'el_GR' : 'en_US',
      type: 'website',
      images: [{ url: '/og-image.jpg', width: 1200, height: 630 }]
    },
    twitter: {
      card: 'summary_large_image',
      title: t('title'),
      description: t('description'),
      images: ['/og-image.jpg']
    },
    robots: { index: true, follow: true }
  }
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }))
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params

  if (!(routing.locales as readonly string[]).includes(locale)) {
    notFound()
  }

  // Explicitly inject the route-param locale into next-intl's request context.
  // Without this, getMessages() and useTranslations() in server components may
  // fall back to the defaultLocale ('el') regardless of the URL.
  setRequestLocale(locale)

  const messages = (await import(`../../../messages/${locale}.json`)).default

  return (
    <NextIntlClientProvider locale={locale} messages={messages}>
      <div className="relative min-h-screen">
        {/* Noise texture overlay */}
        <div className="noise-overlay" aria-hidden="true" />

        {/* Ambient glow blobs */}
        <div
          className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
          aria-hidden="true"
        >
          <div
            className="absolute -top-40 -left-40 h-175 w-175 rounded-full opacity-[0.12]"
            style={{
              background:
                'radial-gradient(circle, rgba(79,70,229,0.6) 0%, transparent 70%)',
              filter: 'blur(80px)'
            }}
          />
          <div
            className="absolute -top-20 right-0 h-125 w-125 rounded-full opacity-[0.08]"
            style={{
              background:
                'radial-gradient(circle, rgba(124,58,237,0.6) 0%, transparent 70%)',
              filter: 'blur(80px)'
            }}
          />
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-150 w-150 rounded-full opacity-[0.04]"
            style={{
              background:
                'radial-gradient(circle, rgba(99,102,241,0.4) 0%, transparent 70%)',
              filter: 'blur(100px)'
            }}
          />
        </div>

        <div className="relative z-10">
          {children}
        </div>
      </div>
      <Toaster
        theme="dark"
        toastOptions={{
          style: {
            background: '#0e0e11',
            border: '1px solid rgba(255,255,255,0.08)',
            color: '#f4f4f5'
          }
        }}
      />
    </NextIntlClientProvider>
  )
}
