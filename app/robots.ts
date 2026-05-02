import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
      },
    ],
    sitemap: 'https://sweet-bonanza-2500.vercel.app/sitemap.xml',
    host: 'https://sweet-bonanza-2500.vercel.app',
  }
}
