'use client'

import { useState, useCallback } from 'react'
import { Copy, Check } from 'lucide-react'
import { AFFILIATE_LINK, PROMO_CODE } from '@/lib/i18n'

interface PromoProps {
  t: {
    promoTitle: string
    promoSub: string
    promoBonus1: string
    promoBonus1sub: string
    promoBonus2: string
    promoBonus2sub: string
    promoCodeLabel: string
    promoCopyHint: string
    promoCopied: string
    promoCta: string
  }
}

export default function PromoSection({ t }: PromoProps) {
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
      id="bonus"
      className="relative z-10 py-14 md:py-20"
      aria-label={t.promoTitle}
    >
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className="relative rounded-3xl p-6 sm:p-10 flex flex-col items-center gap-7"
          style={{
            background: 'linear-gradient(145deg, #2d0a4e 0%, #1a0a2e 60%, #0a0520 100%)',
            border: '2px solid rgba(255,77,158,0.35)',
            boxShadow: '0 0 80px rgba(224,0,122,0.15), 0 20px 60px rgba(0,0,0,0.25)',
          }}
        >
          {/* Rainbow top bar */}
          <div className="absolute top-0 left-0 right-0 h-1.5 rounded-t-3xl overflow-hidden" aria-hidden="true"
            style={{ background: 'linear-gradient(90deg, #ff4d9e, #fbbf24, #38bdf8, #a855f7, #ff4d9e)' }} />

          {/* Title */}
          <div className="text-center">
            <h2 className="text-3xl md:text-4xl font-black leading-tight text-balance"
              style={{
                background: 'linear-gradient(135deg, #ff4d9e 0%, #fbbf24 60%, #fff 100%)',
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                filter: 'drop-shadow(0 2px 6px rgba(255,77,158,0.4))',
              }}>
              {t.promoTitle}
            </h2>
            <p className="mt-2 text-sm font-semibold" style={{ color: '#f9a8d4' }}>
              {t.promoSub}
            </p>
          </div>

          {/* Bonus cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
            {/* 500% card */}
            <div className="candy-card-pink rounded-2xl p-5 text-center">
              <div className="text-4xl font-black leading-none"
                style={{
                  background: 'linear-gradient(135deg, #ff4d9e, #e0007a, #fbbf24)',
                  WebkitBackgroundClip: 'text',
                  backgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  filter: 'drop-shadow(0 1px 4px rgba(255,77,158,0.4))',
                }}>
                500%
              </div>
              <div className="text-white font-black mt-1 text-sm">{t.promoBonus1.replace('500% ', '')}</div>
              <div className="text-xs mt-1 font-semibold" style={{ color: '#f9a8d4' }}>{t.promoBonus1sub}</div>
            </div>

            {/* 600% card */}
            <div className="candy-card-cyan rounded-2xl p-5 text-center">
              <div className="text-4xl font-black leading-none"
                style={{
                  background: 'linear-gradient(135deg, #38bdf8, #0ea5e9, #a855f7)',
                  WebkitBackgroundClip: 'text',
                  backgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  filter: 'drop-shadow(0 1px 4px rgba(56,189,248,0.4))',
                }}>
                600%
              </div>
              <div className="text-white font-black mt-1 text-sm">{t.promoBonus2.replace('600% ', '')}</div>
              <div className="text-xs mt-1 font-semibold" style={{ color: '#bae6fd' }}>{t.promoBonus2sub}</div>
            </div>
          </div>

          {/* Promo code field */}
          <div className="w-full">
            <p className="text-xs font-bold text-center mb-2 uppercase tracking-wider" style={{ color: '#f9a8d4' }}>
              {t.promoCodeLabel}
            </p>
            <button
              onClick={handleCopy}
              className="promo-field w-full flex items-center justify-between px-6 py-4 gap-3 transition-all duration-150"
              aria-label={`${t.promoCodeLabel} ${PROMO_CODE} — ${t.promoCopyHint}`}
            >
              <span className="text-2xl font-black tracking-[0.2em]" style={{ color: '#e0007a' }}>
                {PROMO_CODE}
              </span>
              <span className="flex items-center gap-2 text-xs font-bold"
                style={{ color: copied ? '#22c55e' : '#e0007a' }}>
                {copied ? (
                  <span className="copy-feedback flex items-center gap-1">
                    <Check size={15} />
                    <span>{t.promoCopied}</span>
                  </span>
                ) : (
                  <>
                    <Copy size={15} />
                    <span>{t.promoCopyHint}</span>
                  </>
                )}
              </span>
            </button>
          </div>

          {/* Main CTA */}
          <a
            href={AFFILIATE_LINK}
            target="_blank"
            rel="noopener noreferrer sponsored"
            className="btn-candy-primary btn-pulse w-full text-center py-4 text-lg font-black inline-block"
          >
            {t.promoCta}
          </a>
        </div>
      </div>
    </section>
  )
}
