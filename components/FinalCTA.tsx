'use client'

import { useState, useCallback } from 'react'
import Image from 'next/image'
import { Copy, Check } from 'lucide-react'
import { AFFILIATE_LINK, PROMO_CODE } from '@/lib/i18n'

interface FinalCTAProps {
  t: {
    finalCtaTitle: string
    finalCtaSub: string
    finalCtaBonus1: string
    finalCtaBonus2: string
    finalCtaCta: string
    finalCtaResponsible: string
    promoCodeLabel: string
    promoCopyHint: string
    promoCopied: string
  }
}

export default function FinalCTA({ t }: FinalCTAProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(PROMO_CODE)
    } catch {
      const el = document.createElement('textarea')
      el.value = PROMO_CODE
      document.body.appendChild(el)
      el.select()
      document.execCommand('copy')
      document.body.removeChild(el)
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 2500)
  }, [])

  return (
    <section
      id="play-now"
      className="relative z-10 py-16 md:py-24 overflow-hidden"
      aria-label={t.finalCtaTitle}
    >
      {/* Candy world BG */}
      <div className="absolute inset-0 -z-10">
        <Image
          src="/images/reference-candy-world-01.webp"
          alt=""
          fill
          className="object-cover object-top opacity-30"
          loading="lazy"
          sizes="100vw"
        />
        <div className="absolute inset-0"
          style={{ background: 'linear-gradient(180deg, rgba(252,231,243,0.7) 0%, rgba(252,231,243,0.95) 100%)' }} />
      </div>

      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center gap-8 text-center">

        {/* Logo */}
        <Image
          src="/images/logo-sweet-bonanza-2500.webp"
          alt="Sweet Bonanza 2500"
          width={120}
          height={120}
          className="drop-shadow-2xl"
          loading="lazy"
        />

        {/* Headline */}
        <div>
          <h2 className="brand-title text-4xl md:text-5xl leading-tight text-balance"
            style={{
              background: 'linear-gradient(135deg, #e0007a 0%, #c026d3 50%, #fbbf24 100%)',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}>
            {t.finalCtaTitle}
          </h2>
          <p className="mt-3 text-base font-semibold leading-relaxed text-balance"
            style={{ color: '#6b3a5e' }}>
            {t.finalCtaSub}
          </p>
        </div>

        {/* Bonus strip */}
        <div className="flex flex-wrap justify-center gap-3">
          <span className="px-5 py-2 rounded-full font-black text-sm"
            style={{
              background: 'linear-gradient(135deg, #ff4d9e, #e0007a)',
              color: '#fff',
              boxShadow: '0 4px 16px rgba(224,0,122,0.35)',
            }}>
            {t.finalCtaBonus1}
          </span>
          <span className="px-5 py-2 rounded-full font-black text-sm"
            style={{
              background: 'linear-gradient(135deg, #38bdf8, #0ea5e9)',
              color: '#fff',
              boxShadow: '0 4px 16px rgba(14,165,233,0.35)',
            }}>
            {t.finalCtaBonus2}
          </span>
        </div>

        {/* Promo code */}
        <button
          onClick={handleCopy}
          className="promo-field px-8 py-3 flex items-center gap-4"
          aria-label={`${t.promoCodeLabel} ${PROMO_CODE}`}
        >
          <span className="text-xl font-black tracking-[0.2em]" style={{ color: '#e0007a' }}>
            {PROMO_CODE}
          </span>
          <span style={{ color: copied ? '#22c55e' : '#e0007a' }}>
            {copied ? (
              <span className="copy-feedback flex items-center gap-1 text-xs font-bold">
                <Check size={14} />
                {t.promoCopied}
              </span>
            ) : (
              <Copy size={16} />
            )}
          </span>
        </button>

        {/* CTA */}
        <a
          href={AFFILIATE_LINK}
          target="_blank"
          rel="noopener noreferrer sponsored"
          className="btn-candy-primary btn-pulse px-10 py-5 text-xl font-black inline-block"
        >
          {t.finalCtaCta}
        </a>

        {/* Responsible gambling note */}
        <p className="text-xs font-semibold" style={{ color: '#c026d3', opacity: 0.75 }}>
          {t.finalCtaResponsible}
        </p>
      </div>
    </section>
  )
}
