'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

interface FaqProps {
  t: {
    faqTitle: string
    faqs: Array<{ q: string; a: string }>
  }
  lang: string
}

export default function FaqSection({ t, lang }: FaqProps) {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <section
      id="faq"
      className="relative z-10 py-12 md:py-16"
      aria-label={t.faqTitle}
    >
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="section-title text-3xl md:text-4xl font-black text-center mb-10 text-balance">
          {t.faqTitle}
        </h2>

        {/* JSON-LD FAQPage */}
        <script
          type="application/ld+json"
          suppressHydrationWarning
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'FAQPage',
              inLanguage: lang,
              mainEntity: t.faqs.map((f) => ({
                '@type': 'Question',
                name: f.q,
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: f.a,
                },
              })),
            }),
          }}
        />

        <div className="flex flex-col gap-3">
          {t.faqs.map((faq, i) => (
            <div key={i} className="faq-item">
              <button
                className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left transition-colors duration-150 hover:bg-pink-50"
                onClick={() => setOpen(open === i ? null : i)}
                aria-expanded={open === i}
                aria-controls={`faq-answer-${i}`}
                id={`faq-question-${i}`}
              >
                <span className="text-sm sm:text-base font-black leading-snug"
                  style={{ color: '#1a0a2e' }}>
                  {faq.q}
                </span>
                <ChevronDown
                  size={18}
                  className="flex-shrink-0 transition-transform duration-300"
                  style={{
                    color: '#e0007a',
                    transform: open === i ? 'rotate(180deg)' : 'rotate(0deg)',
                  }}
                />
              </button>

              <div
                id={`faq-answer-${i}`}
                role="region"
                aria-labelledby={`faq-question-${i}`}
                className="overflow-hidden transition-all duration-300"
                style={{
                  maxHeight: open === i ? '500px' : '0',
                  opacity: open === i ? 1 : 0,
                }}
              >
                <p className="px-5 pb-4 text-sm leading-relaxed"
                  style={{ color: '#6b3a5e', fontWeight: 500 }}>
                  {faq.a}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
