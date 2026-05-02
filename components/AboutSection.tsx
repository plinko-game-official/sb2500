import Image from 'next/image'

interface AboutProps {
  t: {
    aboutTitle: string
    aboutText1: string
    aboutText2: string
    aboutText3: string
    aboutImageAlt: string
  }
}

export default function AboutSection({ t }: AboutProps) {
  return (
    <section
      id="about"
      className="relative z-10 py-12 md:py-16"
      aria-label={t.aboutTitle}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="section-glass rounded-3xl p-6 sm:p-8 md:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">

            {/* Text */}
            <div className="flex flex-col gap-5">
              <h2 className="section-title text-3xl md:text-4xl font-black leading-tight text-balance">
                {t.aboutTitle}
              </h2>
              <p className="text-base leading-relaxed" style={{ color: '#3d1a5e', fontWeight: 500 }}>
                {t.aboutText1}
              </p>
              <p className="text-base leading-relaxed" style={{ color: '#3d1a5e', fontWeight: 500 }}>
                {t.aboutText2}
              </p>
              <p className="text-sm leading-relaxed" style={{ color: '#6b3a5e', fontWeight: 500 }}>
                {t.aboutText3}
              </p>
            </div>

            {/* Screenshot */}
            <div className="rounded-2xl overflow-hidden shadow-2xl"
              style={{ border: '2.5px solid rgba(224,0,122,0.25)' }}>
              <Image
                src="/images/screenshot-base-game-01.webp"
                alt={t.aboutImageAlt}
                width={1100}
                height={620}
                className="w-full h-auto"
                loading="lazy"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}
