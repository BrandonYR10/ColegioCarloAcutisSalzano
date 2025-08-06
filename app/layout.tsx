import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: {
    default: 'Colegio Carlo Acutis Salzano - Formando Futuros Líderes',
    template: '%s | Colegio Carlo Acutis Salzano'
  },
  description: 'Institucion educativa de excelencia que forma estudiantes integrales desde inicial hasta secundaria. Matrículas abiertas.',
  keywords: ['colegio', 'educación', 'inicial', 'primaria', 'secundaria', 'matrícula', 'excelencia académica'],
  authors: [{ name: 'Colegio Carlo Acutis Salzano' }],
  creator: 'Colegio Carlo Acutis Salzano',
  publisher: 'Colegio Carlo Acutis Salzano',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://colegio-excelencia.edu.pe'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Colegio Carlo Acutis Salzano - Formando Futuros Líderes',
    description: 'Institucion educativa de excelencia que forma estudiantes integrales desde inicial hasta secundaria.',
    url: 'https://colegio-carloacutis.edu.pe',
    siteName: 'Colegio Carlo Acutis Salzano',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Colegio Carlo Acutis Salzano',
      },
    ],
    locale: 'es_PE',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Colegio Carlo Acutis Salzano - Formando Futuros Líderes',
    description: 'Institucion educativa de excelencia que forma estudiantes integrales desde inicial hasta secundaria.',
    images: ['/og-image.jpg'],
  },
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
  verification: {
    google: 'google-site-verification-code',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body className={inter.className}>
        {children}
      </body>
    </html>
  )
} 