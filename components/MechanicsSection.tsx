import Image from 'next/image'

const MECHANIC_IMAGES: Record<string, string> = {
  bomb: '/images/candy-bomb.webp',
  heart: '/images/candy-heart.webp',
  square: '/images/candy-square.webp',
  lollipop: '/images/candy-lollipop.webp',
}

interface MechanicsProps {
  t: {
    mechanicsTitle: string
    mechanics: Array<{ title: string; desc: string; img: string }>
  }
}

export default function MechanicsSection({ t }: MechanicsProps) {
  return (
    <section
      id="mechanics"
      className="relative z-10 py-12 md:py-16"
      aria-label={t.mechanicsTitle}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="section-title text-3xl md:text-4xl font-black text-center mb-10 text-balance">
          {t.mechanicsTitle}
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {t.mechanics.map((m) => (
            <div
              key={m.title}
              className="section-glass rounded-2xl p-5 flex flex-col items-center text-center gap-4 transition-all duration-200 hover:-translate-y-1"
              style={{ boxShadow: '0 4px 20px rgba(224,0,122,0.07)' }}
            >
              <div className="w-20 h-20 relative">
                <Image
                  src={MECHANIC_IMAGES[m.img]}
                  alt={m.title}
                  fill
                  className="object-contain drop-shadow-lg"
                  loading="lazy"
                  sizes="80px"
                />
              </div>
              <h3 className="text-base font-black leading-snug"
                style={{ color: '#1a0a2e' }}>
                {m.title}
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: '#6b3a5e', fontWeight: 500 }}>
                {m.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
