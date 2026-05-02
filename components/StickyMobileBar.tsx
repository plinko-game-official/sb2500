'use client'

import { useState, useCallback, useEffect } from 'react'
import { Copy, Check } from 'lucide-react'
import { AFFILIATE_LINK, PROMO_CODE } from '@/lib/i18n'

interface StickyBarProps {
  t: {
    stickyCode: string
    stickyCta: string
    promoCopied: string
  }
}

export default function StickyMobileBar({ t }: StickyBarProps) {
  const [visible, setVisible] = useState(false)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    const hero = document.getElementById('hero')
    if (!hero) { setVisible(true); return }

    const observer = new IntersectionObserver(
      ([entry]) => setVisible(!entry.isIntersecting),
      { threshold: 0.1 }
    )
    observer.observe(hero)
    return () => observer.disconnect()
  }, [])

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
    setTimeout(() => setCopied(false), 2000)
  }, [])

  return (
    <div
      className="sticky-bar md:hidden fixed bottom-0 left-0 right-0 z-40 px-4 py-3 flex items-center justify-between gap-3 transition-transform duration-300"
      style={{
        transform: visible ? 'translateY(0)' : 'translateY(100%)',
        paddingBottom: 'calc(0.75rem + env(safe-area-inset-bottom))',
      }}
      aria-hidden={!visible}
    >
      {/* Promo code */}
      <button
        onClick={handleCopy}
        className="flex items-center gap-2 px-4 py-2 rounded-xl flex-shrink-0"
        style={{
          background: 'rgba(255,255,255,0.1)',
          border: '1.5px dashed rgba(255,77,158,0.6)',
          color: '#ff4d9e',
        }}
        aria-label={`Promo code: ${PROMO_CODE}`}
      >
        {copied ? (
          <span className="copy-feedback flex items-center gap-1 text-xs font-bold" style={{ color: '#22c55e' }}>
            <Check size={14} />
            {t.promoCopied}
          </span>
        ) : (
          <>
            <Copy size={14} />
            <span className="font-black text-sm tracking-widest">{t.stickyCode}</span>
          </>
        )}
      </button>

      {/* CTA */}
      <a
        href={AFFILIATE_LINK}
        target="_blank"
        rel="noopener noreferrer sponsored"
        className="btn-candy-primary flex-1 text-center py-3 text-sm font-black"
      >
        {t.stickyCta}
      </a>
    </div>
  )
}
