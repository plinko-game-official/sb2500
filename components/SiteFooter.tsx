import Image from 'next/image'
import Link from 'next/link'
import type { Lang } from '@/lib/i18n'

interface FooterProps {
  lang: Lang
  t: {
    footerDisclaimer: string
    footerRights: string
    faqTitle: string
    howTitle: string
    aboutTitle: string
  }
}

export default function SiteFooter({ lang, t }: FooterProps) {
  return (
    <footer
      className="relative z-10 py-10 px-4 sm:px-6 lg:px-8 mt-4"
      style={{
        background: 'linear-gradient(180deg, #fce7f3 0%, #fdf4ff 100%)',
        borderTop: '1.5px solid rgba(224,0,122,0.12)',
      }}
    >
      <div className="max-w-6xl mx-auto flex flex-col items-center gap-6">

        {/* Logo + Brand */}
        <Link href={`/${lang}`} className="flex items-center gap-2.5" aria-label="Sweet Bonanza 2500">
          <Image
            src="/images/logo-sweet-bonanza-2500.webp"
            alt="Sweet Bonanza 2500"
            width={40}
            height={40}
            className="rounded-full"
          />
          <span className="font-black text-base"
            style={{
              background: 'linear-gradient(135deg, #e0007a, #c026d3)',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}>
            Sweet Bonanza 2500
          </span>
        </Link>

        {/* Nav links */}
        <nav className="flex flex-wrap justify-center gap-4" aria-label="Footer navigation">
          {[
            { href: '#about', label: t.aboutTitle.split('?')[0].split(' ').slice(0, 3).join(' ') },
            { href: '#mechanics', label: lang === 'ru' ? 'Механики' : 'Mechanics' },
            { href: '#bonus', label: lang === 'ru' ? 'Бонусы' : 'Bonuses' },
            { href: '#faq', label: 'FAQ' },
          ].map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-xs font-bold transition-colors duration-150 hover:underline"
              style={{ color: '#c026d3' }}
            >
              {l.label}
            </a>
          ))}
        </nav>

        {/* Disclaimer */}
        <p className="text-xs leading-relaxed text-center max-w-xl"
          style={{ color: '#9d4e8a' }}>
          {t.footerDisclaimer}
        </p>

        {/* Rights */}
        <p className="text-xs" style={{ color: '#c026d3', opacity: 0.5 }}>
          {t.footerRights}
        </p>
      </div>
    </footer>
  )
}
