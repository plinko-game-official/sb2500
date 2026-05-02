'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'
import { AFFILIATE_LINK } from '@/lib/i18n'
import type { Lang } from '@/lib/i18n'
import { useState } from 'react'

interface HeaderProps {
  lang: Lang
  t: {
    navPlay: string
    heroCta: string
    factsTitle?: string
    aboutTitle?: string
    mechanicsTitle?: string
    howTitle?: string
    faqTitle?: string
  }
}

export default function SiteHeader({ lang, t }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const otherLang = lang === 'ru' ? 'en' : 'ru'

  const navLinks = [
    { label: lang === 'ru' ? 'О игре' : 'About', href: '#about' },
    { label: lang === 'ru' ? 'Механика' : 'Mechanics', href: '#mechanics' },
    { label: lang === 'ru' ? 'Как играть' : 'How to Play', href: '#how-to-play' },
    { label: lang === 'ru' ? 'FAQ' : 'FAQ', href: '#faq' },
  ]

  return (
    <header
      className="relative z-20 w-full py-4 px-4 sm:px-6 lg:px-8"
      style={{
        background: 'rgba(255,255,255,0.75)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        borderBottom: '1.5px solid rgba(255,77,158,0.18)',
      }}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">

        {/* Brand */}
        <Link href={`/${lang}`} className="flex items-center gap-2.5 group" aria-label="Sweet Bonanza 2500 — Home">
          <Image
            src="/images/logo-sweet-bonanza-2500.webp"
            alt="Sweet Bonanza 2500 Logo"
            width={44}
            height={44}
            className="rounded-full drop-shadow-lg group-hover:scale-105 transition-transform duration-200"
          />
          <span className="hidden sm:block font-black text-lg leading-none"
            style={{
              background: 'linear-gradient(135deg, #e0007a 0%, #c026d3 100%)',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}>
            Sweet Bonanza 2500
          </span>
        </Link>

        {/* Desktop Navigation (hidden on mobile) */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="px-3 py-2 rounded-lg text-sm font-semibold transition-all duration-150 hover:bg-white/50"
              style={{ color: '#6b3a5e' }}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right section: Language, Menu, CTA */}
        <div className="flex items-center gap-3">
          {/* Language switcher */}
          <Link
            href={`/${otherLang}`}
            className="px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wide transition-all duration-150 hover:scale-105"
            style={{
              background: 'rgba(224,0,122,0.08)',
              color: '#e0007a',
              border: '1.5px solid rgba(224,0,122,0.25)',
            }}
            aria-label={`Switch to ${otherLang.toUpperCase()}`}
          >
            {otherLang.toUpperCase()}
          </Link>

          {/* Mobile menu toggle (visible on mobile) */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden w-8 h-8 flex items-center justify-center rounded-lg transition-all duration-150"
            style={{
              background: 'rgba(224,0,122,0.1)',
              color: '#e0007a',
            }}
            aria-label="Toggle menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>

          {/* Play CTA */}
          <a
            href={AFFILIATE_LINK}
            target="_blank"
            rel="noopener noreferrer sponsored"
            className="btn-candy-primary hidden sm:inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-black"
          >
            🍭 {t.navPlay}
          </a>
        </div>

      </div>

      {/* Mobile menu (visible on mobile when open) */}
      {mobileMenuOpen && (
        <nav className="md:hidden border-t border-pink-200/30 bg-white/50 px-4 py-3 space-y-2">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2.5 rounded-lg text-sm font-semibold transition-all duration-150 hover:bg-white/70"
              style={{ color: '#6b3a5e' }}
            >
              {link.label}
            </a>
          ))}
          <a
            href={AFFILIATE_LINK}
            target="_blank"
            rel="noopener noreferrer sponsored"
            className="btn-candy-primary w-full flex items-center justify-center gap-1.5 px-4 py-3 text-sm font-black mt-3"
          >
            🍭 {t.navPlay}
          </a>
        </nav>
      )}
    </header>
  )
}
