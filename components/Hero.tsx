'use client'

import { useState, useRef, useCallback, useEffect } from 'react'
import Image from 'next/image'
import dynamic from 'next/dynamic'
import { AFFILIATE_LINK } from '@/lib/i18n'

const WinPopup = dynamic(() => import('./WinPopup'), { ssr: false })

interface HeroProps {
  t: {
    heroLabel: string
    heroTitle: string
    heroTitleAccent: string
    heroSub: string
    heroCta: string
    heroAlt: string
    popupTitle: string
    popupSub: string
    popupCta: string
    popupCopied: string
    promoCodeLabel: string
  }
}

export default function Hero({ t }: HeroProps) {
  const [phase, setPhase] = useState<'image' | 'video' | 'done'>('image')
  const [showPopup, setShowPopup] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)

  // Preload video metadata as soon as the component mounts
  useEffect(() => {
    const vid = videoRef.current
    if (!vid) return
    // Nudge the browser to buffer the first segment
    vid.load()
  }, [])

  const handleCtaClick = useCallback(() => {
    if (phase === 'image') {
      setPhase('video')
      const vid = videoRef.current
      if (vid) {
        vid.currentTime = 0
        vid.play().catch(() => {})
      }
    } else if (phase === 'done') {
      window.open(AFFILIATE_LINK, '_blank', 'noopener,noreferrer')
    } else {
      // video already playing — do nothing
    }
  }, [phase])

  const handleVideoTimeUpdate = useCallback(() => {
    const vid = videoRef.current
    if (!vid || phase !== 'video' || showPopup) return
    
    // Show popup 2 seconds before the video ends
    const timeRemaining = vid.duration - vid.currentTime
    if (timeRemaining <= 2.2 && timeRemaining > 0) {
      setShowPopup(true)
    }
  }, [phase, showPopup])

  const handlePopupClose = useCallback(() => {
    setShowPopup(false)
    setPhase('done')
    const vid = videoRef.current
    if (vid) {
      // Let the video continue to natural end or just keep it in the done state
      // The preview image will show behind the popup during the last 2 seconds
    }
  }, [])

  const stats = [
    { label: 'RTP', val: '96.52%' },
    { label: 'MAX WIN', val: '25\u202f000\u00d7' },
    { label: 'GRID', val: '6\u00d75' },
  ]

  return (
    <>
      <section
        id="hero"
        className="relative z-10 w-full pt-6 pb-10 md:pt-10 md:pb-14 overflow-hidden"
      >
        {/* Background candy world */}
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <Image
            src="/images/reference-candy-world-01.webp"
            alt=""
            fill
            className="object-cover object-bottom opacity-20"
            priority
            sizes="100vw"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(252,231,243,0.6) 0%, rgba(253,244,255,0.88) 60%, rgba(252,231,243,1) 100%)',
            }}
          />
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center gap-6 text-center">

          {/* Provider pill */}
          <span
            className="px-4 py-1.5 rounded-full text-xs font-bold tracking-wide uppercase inline-block"
            style={{
              background: 'rgba(224,0,122,0.1)',
              color: '#e0007a',
              border: '1.5px solid rgba(224,0,122,0.25)',
            }}
          >
            {t.heroLabel}
          </span>

          {/* Title */}
          <h1 className="brand-title text-5xl sm:text-6xl md:text-7xl leading-none text-balance">
            <span className="block" style={{ color: '#1a0a2e' }}>
              {t.heroTitle}
            </span>
            <span
              className="block"
              style={{
                background: 'linear-gradient(135deg, #ff4d9e 0%, #e0007a 45%, #fbbf24 100%)',
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                filter: 'drop-shadow(0 2px 8px rgba(224,0,122,0.3))',
              }}
            >
              {t.heroTitleAccent}
            </span>
          </h1>

          {/* Media container — 16:9, no layout shift */}
          <div className="w-full max-w-2xl mx-auto">
            <div className="hero-media-container">
              {/* Preview image */}
              <div
                className="absolute inset-0 transition-opacity duration-500"
                style={{
                  opacity: phase === 'image' ? 1 : 0,
                  zIndex: phase === 'image' ? 2 : 1,
                  pointerEvents: phase === 'image' ? 'auto' : 'none',
                }}
              >
                <Image
                  src="/images/preview-card-sweet-bonanza-2500.webp"
                  alt={t.heroAlt}
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 672px) 100vw, 672px"
                />
              </div>

              {/* Video — always in DOM for preloading, hidden until phase === 'video' */}
              <video
                ref={videoRef}
                src="/video/video-win-sweet-bonanza-2500.mp4"
                className="absolute inset-0 w-full h-full object-cover transition-opacity duration-500"
                style={{
                  opacity: phase === 'video' ? 1 : 0,
                  zIndex: phase === 'video' ? 2 : 1,
                  pointerEvents: 'none',
                }}
                preload="auto"
                playsInline
                disablePictureInPicture
                onTimeUpdate={handleVideoTimeUpdate}
                aria-hidden="true"
              />

              {/* After video: restore preview image so the box is never empty */}
              {phase === 'done' && (
                <div className="absolute inset-0" style={{ zIndex: 2 }}>
                  <Image
                    src="/images/preview-card-sweet-bonanza-2500.webp"
                    alt={t.heroAlt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 672px) 100vw, 672px"
                  />
                </div>
              )}
            </div>
          </div>

          {/* CTA button — centered under media */}
          <button
            onClick={handleCtaClick}
            className="btn-candy-primary btn-pulse px-10 py-4 text-xl font-black inline-flex items-center gap-2"
            aria-label={t.heroCta}
          >
            {t.heroCta}
          </button>

          {/* Supporting text */}
          <p
            className="text-base sm:text-lg leading-relaxed max-w-xl text-balance"
            style={{ color: '#6b3a5e', fontWeight: 600 }}
          >
            {t.heroSub}
          </p>

          {/* Stats chips */}
          <div className="flex flex-wrap justify-center gap-3">
            {stats.map((s) => (
              <div
                key={s.label}
                className="px-4 py-2 rounded-xl"
                style={{
                  background: 'rgba(255,255,255,0.85)',
                  border: '1.5px solid rgba(224,0,122,0.2)',
                }}
              >
                <span
                  className="text-xs font-bold tracking-wider uppercase block"
                  style={{ color: '#e0007a' }}
                >
                  {s.label}
                </span>
                <span className="text-sm font-black" style={{ color: '#1a0a2e' }}>
                  {s.val}
                </span>
              </div>
            ))}
          </div>

        </div>
      </section>

      {showPopup && (
        <WinPopup
          t={t}
          onClose={handlePopupClose}
        />
      )}
    </>
  )
}
