import { AFFILIATE_LINK } from '@/lib/i18n'

interface HowToPlayProps {
  t: {
    howTitle: string
    steps: Array<{ n: string; title: string; desc: string }>
    heroCta: string
  }
}

export default function HowToPlay({ t }: HowToPlayProps) {
  return (
    <section
      id="how-to-play"
      className="relative z-10 py-12 md:py-16"
      aria-label={t.howTitle}
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="section-title text-3xl md:text-4xl font-black text-center mb-10 text-balance">
          {t.howTitle}
        </h2>

        <div className="flex flex-col gap-4">
          {t.steps.map((s) => (
            <div
              key={s.n}
              className="section-glass rounded-2xl px-5 py-4 flex items-start gap-4"
            >
              <div className="step-number">{s.n}</div>
              <div>
                <h3 className="text-base font-black" style={{ color: '#1a0a2e' }}>
                  {s.title}
                </h3>
                <p className="text-sm mt-0.5 leading-relaxed" style={{ color: '#6b3a5e', fontWeight: 500 }}>
                  {s.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <a
            href={AFFILIATE_LINK}
            target="_blank"
            rel="noopener noreferrer sponsored"
            className="btn-candy-primary inline-flex items-center gap-2 px-9 py-4 text-lg font-black"
          >
            {t.heroCta}
          </a>
        </div>
      </div>
    </section>
  )
}
