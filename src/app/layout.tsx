import type { Metadata } from 'next'
import { Cormorant_Garamond, Plus_Jakarta_Sans } from 'next/font/google'
import './globals.css'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  variable: '--font-cormorant',
  weight: ['300', '400', '500', '600', '700'],
  display: 'swap',
})

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  weight: ['300', '400', '500', '600', '700', '800'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Impact Events | Luxury Mandap Decorators & Premium Caterers in Rajkot',
  description: 'Impact Events in Jamnagar Road, Rajkot offers luxury mandap decoration, royal wedding stage designs, theme decorations, and premium catering services with over 7 years of professional experience.',
  keywords: 'Impact Events Rajkot, Mandap Decorators Rajkot, Caterers Rajkot, Wedding Decorators Rajkot, Event Management Rajkot, Jamnagar Road Rajkot, catering service',
  openGraph: {
    title: 'Impact Events | Luxury Mandap Decorators & Premium Caterers in Rajkot',
    description: 'Create unforgettable event experiences. Specializing in luxury mandap decor and royal catering with 7+ years of experience.',
    images: ['/images/mandap_decor.png'],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang='en'
      className={`${cormorant.variable} ${jakarta.variable} h-full scroll-smooth antialiased`}
    >
      <body className='min-h-full bg-luxury-bg text-foreground flex flex-col'>
        {children}
      </body>
    </html>
  )
}
