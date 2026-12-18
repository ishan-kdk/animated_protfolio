import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import { Navigation } from '@/components/Navigation'
import { Hero } from '@/components/Hero'
import { Philosophy } from '@/components/Philosophy'
import { WhatIBuild } from '@/components/WhatIBuild'
import { Skills } from '@/components/Skills'
import { Services } from '@/components/Services'
import { Certificates } from '@/components/Certificates'
import { Contact } from '@/components/Contact'
import { Footer } from '@/components/Footer'
import { LoaderOverlay } from '@/components/LoaderOverlay'
import { CustomCursor } from '@/components/CustomCursor'
import { ScrollToPlayPanel } from '@/components/ScrollToPlayPanel'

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

export default function HomePage() {
  return (
    <>
      <LoaderOverlay />
      <CustomCursor />
      <Navigation />

      <main id="main-content" className="relative">
        <Hero />
        <Philosophy />
        <WhatIBuild />
        <Skills />
        <Services />
        <Certificates />
        <Contact />
        <ScrollToPlayPanel />
      </main>

      <Footer />
    </>
  )
}