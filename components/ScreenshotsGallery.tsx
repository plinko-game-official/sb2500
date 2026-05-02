'use client'

import { useState } from 'react'
import Image from 'next/image'
import { X } from 'lucide-react'

const SCREENSHOTS = [
  {
    src: '/images/screenshot-multiplier-2500.webp',
    alt: 'Sweet Bonanza 2500 — intro with symbols pay anywhere',
  },
  {
    src: '/images/screenshot-base-game-01.webp',
    alt: 'Sweet Bonanza 2500 — base game with 1000x multiplier bomb',
  },
  {
    src: '/images/screenshot-free-spins-01.webp',
    alt: 'Sweet Bonanza 2500 — free spins feature',
  },
  {
    src: '/images/screenshot-big-win-01.webp',
    alt: 'Sweet Bonanza 2500 — big win SUPERB! $11,520 with 45x multiplier',
  },
]

interface GalleryProps {
  t: {
    screenshotsTitle: string
    screenshotsDesc: string
  }
}

export default function ScreenshotsGallery({ t }: GalleryProps) {
  const [lightbox, setLightbox] = useState<number | null>(null)

  return (
    <section
      id="screenshots"
      className="relative z-10 py-12 md:py-16"
      aria-label={t.screenshotsTitle}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="section-title text-3xl md:text-4xl font-black text-center mb-3 text-balance">
          {t.screenshotsTitle}
        </h2>
        <p className="text-center text-sm font-semibold mb-8" style={{ color: '#c026d3' }}>
          {t.screenshotsDesc}
        </p>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {SCREENSHOTS.map((s, i) => (
            <button
              key={i}
              className="gallery-thumb block"
              onClick={() => setLightbox(i)}
              aria-label={`View: ${s.alt}`}
            >
              <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
                <Image
                  src={s.src}
                  alt={s.alt}
                  fill
                  className="object-cover rounded-xl"
                  loading="lazy"
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 300px"
                />
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox !== null && (
        <div
          className="popup-overlay fixed inset-0 z-50 flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
          role="dialog"
          aria-modal="true"
        >
          <div className="relative max-w-4xl w-full" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => setLightbox(null)}
              className="absolute -top-10 right-0 w-9 h-9 rounded-full flex items-center justify-center text-white hover:scale-110 transition-transform"
              style={{ background: 'rgba(255,255,255,0.15)' }}
              aria-label="Close"
            >
              <X size={18} />
            </button>
            <Image
              src={SCREENSHOTS[lightbox].src}
              alt={SCREENSHOTS[lightbox].alt}
              width={1280}
              height={720}
              className="rounded-2xl w-full h-auto shadow-2xl"
              sizes="(max-width: 1024px) 100vw, 900px"
            />
            <p className="text-center text-sm mt-3 font-semibold" style={{ color: '#f9a8d4' }}>
              {SCREENSHOTS[lightbox].alt}
            </p>
          </div>
        </div>
      )}
    </section>
  )
}
