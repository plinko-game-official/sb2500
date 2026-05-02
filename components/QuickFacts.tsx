interface QuickFactsProps {
  t: {
    factsTitle: string
    facts: Array<{ label: string; value: string; icon: string }>
  }
}

export default function QuickFacts({ t }: QuickFactsProps) {
  return (
    <section
      id="facts"
      className="relative z-10 py-12 md:py-16"
      aria-label={t.factsTitle}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="section-title text-3xl md:text-4xl font-black text-center mb-10 text-balance">
          {t.factsTitle}
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {t.facts.map((f) => (
            <div key={f.label} className="fact-card p-4 flex flex-col items-center text-center gap-2">
              <span className="text-3xl" aria-hidden="true">{f.icon}</span>
              <span className="text-xs font-bold uppercase tracking-wider"
                style={{ color: '#c026d3' }}>
                {f.label}
              </span>
              <span className="text-lg font-black leading-tight text-balance"
                style={{ color: '#1a0a2e' }}>
                {f.value}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
