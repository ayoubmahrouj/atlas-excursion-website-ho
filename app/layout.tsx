import type { Metadata, Viewport } from 'next'
import { Playfair_Display, Cormorant_Garamond } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const playfair = Playfair_Display({ 
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

const cormorant = Cormorant_Garamond({ 
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-cormorant',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Atlas Excursion Tours | Luxury Transport & Excursions Marrakech',
  description: 'Service VIP de transport et excursions de luxe à Marrakech. Chauffeur privé, désert d\'Agafay, Essaouira, vallée de l\'Ourika. VIP private driver and luxury tours in Marrakech, Morocco.',
  keywords: [
    'excursions Marrakech',
    'transport Marrakech', 
    'chauffeur privé Marrakech',
    'désert Agafay excursion',
    'Marrakech excursions',
    'private driver Marrakech',
    'Agafay desert tour',
    'Marrakech transport service',
    'VIP transport Morocco',
    'luxury tours Marrakech',
    'Essaouira day trip',
    'Ourika valley tour',
    'Ouzoud waterfalls excursion',
  ],
  authors: [{ name: 'Atlas Excursion Tours' }],
  creator: 'Atlas Excursion Tours',
  publisher: 'Atlas Excursion Tours',
  robots: 'index, follow',
  alternates: {
    canonical: 'https://atlasexcursiontours.com',
  },
  openGraph: {
    type: 'website',
    locale: 'fr_FR',
    alternateLocale: 'en_US',
    url: 'https://atlasexcursiontours.com',
    siteName: 'Atlas Excursion Tours',
    title: 'Atlas Excursion Tours | Luxury Transport & Excursions Marrakech',
    description: 'Service VIP de transport et excursions de luxe à Marrakech. Chauffeur privé, excursions privées et transport premium.',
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
    title: 'Atlas Excursion Tours | Luxury Transport Marrakech',
    description: 'VIP service, private tours and premium transport in Marrakech, Morocco.',
    images: ['/logo.jpeg'],
  },
  icons: {
    icon: '/logo.jpeg',
    apple: '/logo.jpeg',
  },
}

export const viewport: Viewport = {
  themeColor: '#000000',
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
    <html lang="fr" className={`${playfair.variable} ${cormorant.variable}`}>
      <head>
        <link rel="preconnect" href="https://images.unsplash.com" />
      </head>
      <body className="font-sans antialiased bg-black text-white">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
