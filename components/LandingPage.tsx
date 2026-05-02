import SiteHeader from './SiteHeader'
import Hero from './Hero'
import QuickFacts from './QuickFacts'
import AboutSection from './AboutSection'
import MechanicsSection from './MechanicsSection'
import ScreenshotsGallery from './ScreenshotsGallery'
import ComparisonSection from './ComparisonSection'
import AudienceSection from './AudienceSection'
import HowToPlay from './HowToPlay'
import PromoSection from './PromoSection'
import FaqSection from './FaqSection'
import FinalCTA from './FinalCTA'
import SiteFooter from './SiteFooter'
import FloatingCandies from './FloatingCandies'
import StickyMobileBar from './StickyMobileBar'
import type { Lang } from '@/lib/i18n'

interface LandingPageProps {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  t: any
  lang: Lang
}

export default function LandingPage({ t, lang }: LandingPageProps) {
  return (
    <div className="relative min-h-screen" style={{ background: 'linear-gradient(180deg, #fce7f3 0%, #fdf4ff 50%, #fce7f3 100%)' }}>
      {/* Floating candy particles */}
      <FloatingCandies />

      {/* JSON-LD: WebPage */}
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebPage',
            name: t.metaTitle,
            description: t.metaDesc,
            inLanguage: lang,
            url: `https://sweet-bonanza-2500.vercel.app/${lang}`,
            about: {
              '@type': 'VideoGame',
              name: 'Sweet Bonanza 2500',
              description: t.metaDesc,
              publisher: { '@type': 'Organization', name: 'Pragmatic Play' },
              genre: 'Slot',
            },
          }),
        }}
      />

      {/* JSON-LD: BreadcrumbList */}
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              {
                '@type': 'ListItem',
                position: 1,
                name: 'Sweet Bonanza 2500',
                item: `https://sweet-bonanza-2500.vercel.app/${lang}`,
              },
            ],
          }),
        }}
      />

      {/* Site Header */}
      <SiteHeader lang={lang} t={t} />

      {/* Main content */}
      <main id="main-content">
        <Hero t={t} />
        <QuickFacts t={t} />
        <AboutSection t={t} />
        <MechanicsSection t={t} />
        <ScreenshotsGallery t={t} />
        <ComparisonSection t={t} lang={lang} />
        <AudienceSection t={t} />
        <HowToPlay t={t} />
        <PromoSection t={t} />
        <FaqSection t={t} lang={lang} />
        <FinalCTA t={t} />
      </main>

      <SiteFooter lang={lang} t={t} />
      <StickyMobileBar t={t} />
    </div>
  )
}
