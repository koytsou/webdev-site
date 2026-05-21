import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin', 'greek'],
  variable: '--font-inter',
  display: 'swap'
})

export const metadata: Metadata = {
  title: 'Web Agency',
  description: 'Modern web development services'
}

export default function RootLayout({
  children
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="el" className={`dark ${inter.variable}`} data-scroll-behavior="smooth">
      <body className="bg-base text-zinc-100 antialiased">
        {children}
      </body>
    </html>
  )
}
