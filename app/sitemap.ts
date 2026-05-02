import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://sweet-bonanza-2500.vercel.app'
  const now = new Date()

  return [
    {
      url: `${base}/ru`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 1.0,
      alternates: {
        languages: {
          ru: `${base}/ru`,
          en: `${base}/en`,
        },
      },
    },
    {
      url: `${base}/en`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.9,
      alternates: {
        languages: {
          ru: `${base}/ru`,
          en: `${base}/en`,
        },
      },
    },
  ]
}
