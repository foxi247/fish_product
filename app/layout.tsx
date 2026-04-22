import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import Providers from '@/components/Providers'
import './globals.css'

const inter = Inter({ subsets: ['latin', 'cyrillic'] })

export const metadata: Metadata = {
  title: 'РыбаРынок — Свежие морепродукты с доставкой',
  description:
    'Интернет-магазин свежей рыбы и морепродуктов с доставкой на дом. Лосось, краб, креветки, икра от проверенных поставщиков.',
  keywords: ['рыба', 'морепродукты', 'лосось', 'краб', 'икра', 'доставка', 'fish', 'seafood'],
  openGraph: {
    title: 'РыбаРынок — Smart Sales System',
    description: 'Свежие морепродукты с AI-помощником и доставкой',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ru" suppressHydrationWarning>
      <body className={`${inter.className} antialiased`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
