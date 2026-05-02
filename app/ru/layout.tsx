import type { Metadata } from 'next'
import { t } from '@/lib/i18n'

const tr = t.ru

export const metadata: Metadata = {
  title: tr.metaTitle,
  description: tr.metaDesc,
  alternates: {
    canonical: 'https://sweet-bonanza-2500.vercel.app/ru',
    languages: {
      'ru': 'https://sweet-bonanza-2500.vercel.app/ru',
      'en': 'https://sweet-bonanza-2500.vercel.app/en',
    },
  },
  openGraph: {
    title: tr.ogTitle,
    description: tr.ogDesc,
    type: 'website',
    locale: 'ru_RU',
    alternateLocale: ['en_US'],
    siteName: 'Sweet Bonanza 2500',
    images: [
      {
        url: '/images/preview-card-sweet-bonanza-2500.webp',
        width: 1600,
        height: 900,
        alt: 'Sweet Bonanza 2500 — игра Pragmatic Play',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: tr.ogTitle,
    description: tr.ogDesc,
    images: ['/images/preview-card-sweet-bonanza-2500.webp'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  keywords: ['Sweet Bonanza 2500', 'Свит Бонанза 2500', 'Sweet Bonanza 2500 демо', 'Свит Бонанза 2500 играть'],
}

export default function RuLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
