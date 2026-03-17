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
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-cormorant',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Atlas Excursion | Luxury Transport & Tours Marrakech',
  description: 'Service VIP de transport et excursions de luxe a Marrakech. Chauffeur prive, desert Agafay, Essaouira, vallee Ourika. Premium private driver and luxury tours in Marrakech.',
  keywords: [
    'excursions Marrakech',
    'transport VIP Marrakech', 
    'chauffeur prive Marrakech',
    'desert Agafay',
    'luxury tours Morocco',
    'private driver Marrakech',
    'Essaouira day trip',
    'Ourika valley tour',
  ],
  authors: [{ name: 'Atlas Excursion' }],
  creator: 'Atlas Excursion',
  robots: 'index, follow',
  openGraph: {
    type: 'website',
    locale: 'fr_FR',
    alternateLocale: 'en_US',
    url: 'https://atlasexcursion.com',
    siteName: 'Atlas Excursion',
    title: 'Atlas Excursion | Luxury Transport Marrakech',
    description: 'Service VIP de transport et excursions de luxe a Marrakech.',
    images: [{ url: '/logo.jpeg', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Atlas Excursion | Luxury Transport Marrakech',
    description: 'VIP service, private tours and premium transport in Marrakech.',
    images: ['/logo.jpeg'],
  },
  icons: {
    icon: '/logo.jpeg',
    apple: '/logo.jpeg',
  },
}

export const viewport: Viewport = {
  themeColor: '#F5F3EE',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr" className={`${playfair.variable} ${cormorant.variable}`}>
      <body className="font-sans antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
