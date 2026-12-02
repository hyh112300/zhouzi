import type { Metadata, Viewport } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import { Header } from '@/components/layout/Header'
import { MobileZoomGuard } from '@/components/layout/MobileZoomGuard'
import { ScrollCoordinatorProvider } from '@/components/layout/ScrollCoordinator'
import { SmoothScrollProvider } from '@/components/layout/SmoothScrollProvider'
import { ThemeProvider } from '@/components/layout/ThemeProvider'
import { Footer } from '@/components/sections/Footer'
import { SITE } from '@/lib/constants'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
})

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: 'cover',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f5efe6' },
    { media: '(prefers-color-scheme: dark)', color: '#0c0d10' },
  ],
}

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.author} — 前端开发工程师`,
    template: `%s — ${SITE.author}`,
  },
  description: SITE.description,
  authors: [{ name: SITE.author }],
  creator: SITE.author,
  openGraph: {
    type: 'website',
    locale: 'zh_CN',
    siteName: SITE.title,
    title: `${SITE.author} — 前端开发工程师`,
    description: SITE.description,
    url: SITE.url,
  },
  twitter: {
    card: 'summary_large_image',
    title: `${SITE.author} — 前端开发工程师`,
    description: SITE.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      'index': true,
      'follow': true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

const THEME_INIT_SCRIPT = `(() => {
  try {
    const stored = localStorage.getItem('theme-mode');
    const sysLight = window.matchMedia('(prefers-color-scheme: light)').matches;
    const theme = (stored === 'light' || stored === 'dark') ? stored : (sysLight ? 'light' : 'dark');
    const root = document.documentElement;
    root.classList.toggle('dark', theme === 'dark');
    root.classList.toggle('light', theme === 'light');
  } catch {}
})();`

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} font-body bg-bg-primary text-text-primary antialiased`}
      >
        <ThemeProvider>
          <MobileZoomGuard />
          <SmoothScrollProvider>
            <ScrollCoordinatorProvider>
              <Header />
              <main className="relative">{children}</main>
              <Footer />
            </ScrollCoordinatorProvider>
          </SmoothScrollProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
