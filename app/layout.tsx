import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL('https://my-next-site-eta.vercel.app'),
  title: 'DIVINUM — Ideas, given a material life',
  description: 'An independent creative studio shaping identities and digital experiences for culture-led brands, places and ideas.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    siteName: 'DIVINUM',
    url: '/',
    title: 'DIVINUM — Ideas, given a material life',
    description: 'An independent creative studio shaping identities and digital experiences for culture-led brands, places and ideas.',
    images: [
      {
        url: '/og.svg',
        width: 1920,
        height: 1080,
        alt: 'DIVINUM — Ideas, given a material life',
      },
    ],
    locale: 'en_GB',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'DIVINUM — Ideas, given a material life',
    description: 'An independent creative studio shaping identities and digital experiences for culture-led brands, places and ideas.',
    images: ['/og.svg'],
  },
  robots: {
    index: true,
    follow: true,
  },
  other: {
    'color-scheme': 'light',
    'theme-color': '#EEEAE0',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#EEEAE0',
  maximumScale: 5,
  userScalable: true,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en-GB">
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="icon" href="/favicon-32.png" sizes="32x32" type="image/png" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Organization',
            additionalType: 'https://schema.org/ProfessionalService',
            name: 'DIVINUM',
            url: 'https://my-next-site-eta.vercel.app',
            description: 'Independent creative studio for culture-shaping brands, spaces and ideas.',
            areaServed: 'Worldwide',
          }) }}
        />
      </head>
      <body>
        {children}
      </body>
    </html>
  )
}
