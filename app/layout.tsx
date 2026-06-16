import { Analytics } from '@vercel/analytics/next'
import type { Metadata } from 'next'
import { Inter, Geist_Mono } from 'next/font/google'
import './globals.css'
import { Web3Provider } from '@/context/Web3Context'
import { ThemeProvider } from '@/context/ThemeContext'
import { ThreeDBackground } from '@/components/ThreeDBackground'
import { AdminKeyboardShortcut } from '@/components/AdminKeyboardShortcut'

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  display: 'swap',
})
const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'ArcSwap - Decentralized Exchange',
  description: 'ArcSwap: Trade, earn, and explore decentralized finance on Arc Testnet',
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${geistMono.variable}`}>
      <body className="font-sans antialiased bg-background text-foreground relative overflow-x-hidden">
        {/* Atmospheric glows - static positioning */}
        <div className="glow-cyan" aria-hidden="true" />
        <div className="glow-purple" aria-hidden="true" />
        <div className="glow-blue" aria-hidden="true" />

        <ThreeDBackground />
        <div className="relative z-10 content-wrapper">
          <ThemeProvider>
            <Web3Provider>
              <AdminKeyboardShortcut />
              {children}
            </Web3Provider>
          </ThemeProvider>
        </div>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
