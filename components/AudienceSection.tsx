interface AudienceProps {
  t: {
    audienceTitle: string
    audienceVolatilityHead: string
    audienceVolatilityText: string
    audienceForWhom: Array<{ title: string; desc: string }>
    audienceNotForText: string
  }
}

export default function AudienceSection({ t }: AudienceProps) {
  return (
    <section
      id="audience"
      className="relative z-10 py-12 md:py-16"
      aria-label={t.audienceTitle}
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="section-title text-3xl md:text-4xl font-black text-center mb-10 text-balance">
          {t.audienceTitle}
        </h2>

        <div className="flex flex-col gap-6">
          {/* Volatility explainer */}
          <div
            className="section-glass rounded-2xl p-6"
            style={{ borderLeft: '4px solid #e0007a' }}
          >
            <h3 className="text-base font-black mb-2" style={{ color: '#1a0a2e' }}>
              {t.audienceVolatilityHead}
            </h3>
            <p className="text-sm leading-relaxed" style={{ color: '#3d1a5e', fontWeight: 500 }}>
              {t.audienceVolatilityText}
            </p>
          </div>

          {/* For whom cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {t.audienceForWhom.map((item, i) => (
              <div
                key={i}
                className="section-glass rounded-2xl p-5 flex flex-col gap-2"
              >
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center text-white font-black text-sm flex-shrink-0"
                  style={{ background: 'linear-gradient(135deg, #ff4d9e, #e0007a)' }}
                >
                  {i + 1}
                </div>
                <h3 className="text-sm font-black leading-snug" style={{ color: '#1a0a2e' }}>
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: '#6b3a5e', fontWeight: 500 }}>
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Not for whom note */}
          <div
            className="rounded-2xl px-6 py-4 text-sm leading-relaxed font-medium"
            style={{
              background: 'rgba(255,255,255,0.6)',
              border: '1.5px solid rgba(224,0,122,0.15)',
              color: '#6b3a5e',
            }}
          >
            {t.audienceNotForText}
          </div>
        </div>
      </div>
    </section>
  )
}
