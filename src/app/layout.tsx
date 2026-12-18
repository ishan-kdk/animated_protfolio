import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
})

export const metadata: Metadata = {
  title: {
    default: 'DevPortfolio | Full-Stack Developer & Creative Engineer',
    template: '%s | DevPortfolio',
  },
  description: 'Full-stack developer and creative engineer specializing in React, Node.js, WebGL, and performance optimization. Building exceptional digital experiences.',
  keywords: [
    'full-stack developer',
    'React',
    'Next.js',
    'TypeScript',
    'Node.js',
    'WebGL',
    'Three.js',
    'performance optimization',
    'design systems',
    'creative engineering',
    'software architect',
  ],
  authors: [{ name: 'DevPortfolio' }],
  creator: 'DevPortfolio',
  publisher: 'DevPortfolio',
  formatDetection: {
    email: false,
    telephone: false,
    address: false,
  },
  metadataBase: new URL('https://devportfolio.example.com'),
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://devportfolio.example.com',
    siteName: 'DevPortfolio',
    title: 'DevPortfolio | Full-Stack Developer & Creative Engineer',
    description: 'Full-stack developer and creative engineer specializing in React, Node.js, WebGL, and performance optimization.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'DevPortfolio - Full-Stack Developer & Creative Engineer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'DevPortfolio | Full-Stack Developer & Creative Engineer',
    description: 'Full-stack developer and creative engineer specializing in React, Node.js, WebGL, and performance optimization.',
    images: ['/og-image.png'],
    creator: '@username',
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

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#020617' },
  ],
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} dark`} suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://fonts.googleapis.com" />
        <link rel="dns-prefetch" href="https://fonts.gstatic.com" />
      </head>
      <body className={`${inter.className} min-h-screen bg-dark-950 text-dark-50`}>
        {children}
      </body>
    </html>
  )
}