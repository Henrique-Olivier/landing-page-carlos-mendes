import type { Metadata } from 'next'
import { Manrope, Newsreader } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const manrope = Manrope({ 
  subsets: ["latin"],
  variable: '--font-manrope',
  display: 'swap',
})

const newsreader = Newsreader({ 
  subsets: ["latin"],
  variable: '--font-newsreader',
  display: 'swap',
  style: ['normal', 'italic'],
})

export const metadata: Metadata = {
  title: 'Dr. Carlos Mendes | Advogado Trabalhista',
  description: 'Mais de 500 trabalhadores recuperaram seus direitos e dignidade através de uma defesa jurídica estratégica e humanizada.',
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
    <html lang="pt-BR">
      <body className={`${manrope.variable} ${newsreader.variable} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
