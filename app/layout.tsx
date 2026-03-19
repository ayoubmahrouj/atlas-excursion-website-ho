import type { Metadata, Viewport } from 'next'
import { Playfair_Display, Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const playfair = Playfair_Display({ 
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://atlasexcursion.com'),
  title: 'Atlas Excursion | Transport VIP & Excursions de Luxe Marrakech',
  description: 'Service premium de transport VIP et excursions privees a Marrakech. Chauffeur prive Mercedes, desert Agafay, Essaouira, vallee Ourika, cascades Ouzoud. Luxury private driver and tours in Marrakech, Morocco.',
  keywords: [
    'excursions Marrakech',
    'transport VIP Marrakech',
    'chauffeur prive Marrakech',
    'private driver Marrakech',
    'desert Agafay tour',
    'Essaouira day trip',
    'Ourika valley excursion',
    'Ouzoud waterfalls tour',
    'luxury tours Morocco',
    'Mercedes V-Class Marrakech',
    'airport transfer Marrakech',
    'transfert aeroport Marrakech',
    'excursion privee Maroc',
    'voyage luxe Marrakech',
    'Marrakech VIP service',
    'Atlas mountains tour',
    'Ait Ben Haddou excursion',
  ],
  authors: [{ name: 'Atlas Excursion Tours' }],
  creator: 'Atlas Excursion Tours',
  publisher: 'Atlas Excursion Tours',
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
  alternates: {
    canonical: 'https://atlasexcursion.com',
    languages: {
      'fr-FR': 'https://atlasexcursion.com',
      'en-US': 'https://atlasexcursion.com/en',
    },
  },
  openGraph: {
    type: 'website',
    locale: 'fr_FR',
    alternateLocale: ['en_US', 'en_GB', 'de_DE', 'es_ES', 'it_IT'],
    url: 'https://atlasexcursion.com',
    siteName: 'Atlas Excursion Tours',
    title: 'Atlas Excursion | Transport VIP & Excursions de Luxe Marrakech',
    description: 'Service premium de transport VIP et excursions privees a Marrakech. Decouvrez le Maroc avec elegance.',
    images: [
      {
        url: '/logo.jpeg',
        width: 1200,
        height: 630,
        alt: 'Atlas Excursion Tours - Luxury Transport Marrakech',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Atlas Excursion | Luxury Transport & Tours Marrakech',
    description: 'Premium VIP transport and private excursions in Marrakech, Morocco.',
    images: ['/logo.jpeg'],
    creator: '@atlasexcursion',
  },
  icons: {
    icon: '/logo.jpeg',
    apple: '/logo.jpeg',
  },
  verification: {
    google: 'your-google-verification-code',
  },
  category: 'travel',
}

export const viewport: Viewport = {
  themeColor: '#0A0A0A',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr" className={`${playfair.variable} ${inter.variable}`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "TravelAgency",
              "name": "Atlas Excursion Tours",
              "description": "Service premium de transport VIP et excursions privees a Marrakech",
              "url": "https://atlasexcursion.com",
              "logo": "https://atlasexcursion.com/logo.jpeg",
              "telephone": "+212657193326",
              "address": {
                "@type": "PostalAddress",
                "addressLocality": "Marrakech",
                "addressCountry": "MA"
              },
              "geo": {
                "@type": "GeoCoordinates",
                "latitude": "31.6295",
                "longitude": "-7.9811"
              },
              "priceRange": "$$",
              "openingHoursSpecification": {
                "@type": "OpeningHoursSpecification",
                "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
                "opens": "00:00",
                "closes": "23:59"
              },
              "sameAs": [
                "https://instagram.com/atlas_excursion_tours"
              ],
              "aggregateRating": {
                "@type": "AggregateRating",
                "ratingValue": "5",
                "reviewCount": "500"
              }
            })
          }}
        />
      </head>
      <body className="font-sans antialiased overflow-x-hidden">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
