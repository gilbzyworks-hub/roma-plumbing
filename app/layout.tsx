import type { Metadata, Viewport } from 'next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import { Providers } from '@/providers/Providers'
import { COMPANY } from '@/constants'
import './globals.css'

// ============================================================
// METADATA
// ============================================================
export const metadata: Metadata = {
  metadataBase: new URL('https://www.romaplumbing.ca'),
  title: {
    default: `${COMPANY.name} | Premium Plumbing in Vaughan, Concord & GTA`,
    template: `%s | ${COMPANY.name}`,
  },
  description: `${COMPANY.description} Call ${COMPANY.phone} for 24/7 emergency plumbing, drain cleaning, water heaters, and bathroom renovations across Vaughan, Concord, and the Greater Toronto Area.`,
  keywords: [
    'plumber Vaughan',
    'plumbing Concord ON',
    'emergency plumber GTA',
    'plumber near me',
    'drain cleaning Vaughan',
    'water heater installation Ontario',
    'bathroom renovation plumbing',
    'commercial plumber Toronto',
    'Roma Plumbing Limited',
    '24/7 plumber Ontario',
    'licensed plumber Vaughan',
    'plumbing contractor GTA',
  ],
  authors: [{ name: COMPANY.name }],
  creator: COMPANY.name,
  publisher: COMPANY.name,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_CA',
    url: 'https://www.romaplumbing.ca',
    siteName: COMPANY.name,
    title: `${COMPANY.name} | Premium Plumbing — Vaughan & GTA`,
    description: `Family-owned plumbing excellence since ${COMPANY.founded}. 24/7 emergency service, licensed & insured. Call ${COMPANY.phone}.`,
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: `${COMPANY.name} — Premium Plumbing in Vaughan, ON`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${COMPANY.name} | Plumbing Excellence in Vaughan & GTA`,
    description: `24/7 emergency plumbing • Licensed & Insured • Family-owned since ${COMPANY.founded}. Call ${COMPANY.phone}.`,
    images: ['/og-image.jpg'],
  },
  alternates: {
    canonical: 'https://www.romaplumbing.ca',
  },
  verification: {
    google: 'your-google-verification-code',
  },
  category: 'Plumbing Services',
}

export const viewport: Viewport = {
  themeColor: '#F7F9FC',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

// ============================================================
// LOCAL BUSINESS SCHEMA
// ============================================================
const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': 'Plumber',
  name: COMPANY.name,
  image: 'https://www.romaplumbing.ca/og-image.jpg',
  telephone: COMPANY.phone,
  email: COMPANY.email,
  address: {
    '@type': 'PostalAddress',
    streetAddress: COMPANY.address.street,
    addressLocality: COMPANY.address.city,
    addressRegion: COMPANY.address.province,
    postalCode: COMPANY.address.postal,
    addressCountry: 'CA',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 43.7946,
    longitude: -79.5279,
  },
  url: 'https://www.romaplumbing.ca',
  sameAs: [COMPANY.social.google],
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '07:00',
      closes: '18:00',
    },
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Saturday', 'Sunday'],
      opens: '08:00',
      closes: '16:00',
    },
  ],
  priceRange: '$$',
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: COMPANY.rating,
    reviewCount: COMPANY.reviewCount,
    bestRating: 5,
    worstRating: 1,
  },
  areaServed: [
    { '@type': 'City', name: 'Vaughan' },
    { '@type': 'City', name: 'Concord' },
    { '@type': 'City', name: 'Woodbridge' },
    { '@type': 'City', name: 'Maple' },
    { '@type': 'City', name: 'Thornhill' },
    { '@type': 'City', name: 'Richmond Hill' },
    { '@type': 'City', name: 'Markham' },
    { '@type': 'City', name: 'North York' },
    { '@type': 'City', name: 'Brampton' },
    { '@type': 'City', name: 'Mississauga' },
  ],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Plumbing Services',
    itemListElement: [
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Emergency Plumbing' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Residential Plumbing' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Commercial Plumbing' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Drain Cleaning' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Water Heater Installation' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Bathroom Renovations' } },
    ],
  },
}

// ============================================================
// LAYOUT
// ============================================================
export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en-CA"
      className={`${GeistSans.variable} ${GeistMono.variable}`}
    >
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessSchema),
          }}
        />
      </head>
      <body className="antialiased overflow-x-hidden" style={{ backgroundColor: '#ffffff', color: '#0F172A' }}>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
