interface ComparisonProps {
  t: {
    comparisonTitle: string
    comparisonIntro: string
    comparisonItems: Array<{
      feature: string
      prev: string
      curr: string
    }>
  }
  lang: string
}

export default function ComparisonSection({ t, lang }: ComparisonProps) {
  const isRu = lang === 'ru'
  return (
    <section
      id="comparison"
      className="relative z-10 py-12 md:py-16"
      aria-label={t.comparisonTitle}
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="section-glass rounded-3xl p-6 sm:p-8 md:p-10">
          <h2 className="section-title text-3xl md:text-4xl font-black mb-3 text-balance">
            {t.comparisonTitle}
          </h2>
          <p className="text-sm font-semibold mb-8 leading-relaxed" style={{ color: '#6b3a5e' }}>
            {t.comparisonIntro}
          </p>

          <div className="overflow-x-auto -mx-2">
            <table className="w-full min-w-[480px] text-sm border-collapse">
              <thead>
                <tr>
                  <th
                    className="text-left px-4 py-3 font-black text-xs uppercase tracking-wider rounded-tl-xl"
                    style={{ background: 'rgba(224,0,122,0.08)', color: '#e0007a' }}
                  >
                    {isRu ? 'Параметр' : 'Feature'}
                  </th>
                  <th
                    className="text-left px-4 py-3 font-black text-xs uppercase tracking-wider"
                    style={{ background: 'rgba(224,0,122,0.05)', color: '#9d4e8a' }}
                  >
                    {isRu ? 'Предыдущие версии' : 'Previous versions'}
                  </th>
                  <th
                    className="text-left px-4 py-3 font-black text-xs uppercase tracking-wider rounded-tr-xl"
                    style={{ background: 'rgba(224,0,122,0.12)', color: '#e0007a' }}
                  >
                    Sweet Bonanza 2500
                  </th>
                </tr>
              </thead>
              <tbody>
                {t.comparisonItems.map((row, i) => (
                  <tr
                    key={i}
                    style={{
                      background: i % 2 === 0 ? 'rgba(255,255,255,0.6)' : 'rgba(252,231,243,0.35)',
                      borderBottom: '1px solid rgba(224,0,122,0.08)',
                    }}
                  >
                    <td className="px-4 py-3 font-bold" style={{ color: '#1a0a2e' }}>
                      {row.feature}
                    </td>
                    <td className="px-4 py-3 font-medium" style={{ color: '#9d4e8a' }}>
                      {row.prev}
                    </td>
                    <td className="px-4 py-3 font-black" style={{ color: '#e0007a' }}>
                      {row.curr}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  )
}
