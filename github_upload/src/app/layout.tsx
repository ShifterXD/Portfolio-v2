import { Inter } from 'next/font/google'
import { ThemeProvider } from '@/lib/theme'
import { Analytics } from '@/lib/analytics'
import '@/styles/globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'Pavel Tagiev - Full-Stack Developer',
  description: 'Full-stack developer passionate about creating beautiful, functional web applications. Specializing in React, Next.js, and modern web technologies.',
  keywords: ['Full-Stack Developer', 'React', 'Next.js', 'TypeScript', 'Web Development'],
  authors: [{ name: 'Pavel Tagiev' }],
  creator: 'Pavel Tagiev',
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
    title: 'Pavel Tagiev - Full-Stack Developer',
    description: 'Full-stack developer passionate about creating beautiful, functional web applications.',
    siteName: 'Pavel Tagiev Portfolio',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Pavel Tagiev - Full-Stack Developer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Pavel Tagiev - Full-Stack Developer',
    description: 'Full-stack developer passionate about creating beautiful, functional web applications.',
    creator: '@paveltagiev',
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
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider defaultTheme="system" storageKey="portfolio-theme">
          {children}
          <Analytics />
        </ThemeProvider>
      </body>
    </html>
  )
}