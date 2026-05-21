'use client'

import { usePathname, useParams } from 'next/navigation'
import { cn } from '@/lib/utils'

const LOCALES = ['el', 'en'] as const

/**
 * Strip any leading locale prefix so we can build locale-switched URLs safely.
 * usePathname() from next/navigation returns the FULL path including locale
 * prefix (e.g. "/en/privacy"), so we must strip it before prepending the
 * target locale — otherwise we get double-locale routes like /en/en.
 */
function stripLocale(path: string): string {
  for (const loc of LOCALES) {
    if (path === `/${loc}`) return '/'
    if (path.startsWith(`/${loc}/`)) return path.slice(loc.length + 1)
  }
  return path
}

export function LanguageSwitcher() {
  // useParams() reads the [locale] segment directly from the Next.js router —
  // more reliable than useLocale() which depends on next-intl's request context.
  const params = useParams()
  const rawPathname = usePathname()

  const currentLocale = (params?.locale as string) || 'el'
  const cleanPath = stripLocale(rawPathname)

  return (
    <div className="flex items-center gap-0.5 rounded-full border border-white/10 bg-white/5 p-0.5">
      {LOCALES.map((loc) => {
        // Build the target URL manually. cleanPath is already stripped of any
        // locale prefix, so prepending /${loc} is always safe.
        const href = `/${loc}${cleanPath === '/' ? '' : cleanPath}`

        return (
          <a
            key={loc}
            href={href}
            aria-label={`Switch to ${loc === 'el' ? 'Greek' : 'English'}`}
            aria-current={currentLocale === loc ? 'true' : undefined}
            className={cn(
              'rounded-full px-3 py-1 text-xs font-medium uppercase tracking-wider transition-all duration-200',
              currentLocale === loc
                ? 'bg-linear-to-r from-indigo-600 to-violet-600 text-white shadow-sm'
                : 'text-zinc-400 hover:text-zinc-200'
            )}
          >
            {loc.toUpperCase()}
          </a>
        )
      })}
    </div>
  )
}
