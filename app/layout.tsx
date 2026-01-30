import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'ETH Skills Dashboard | Claude Code Skills for Ethereum',
  description:
    'Discover, share, and learn Ethereum-related Claude Code skills. Community-driven collection of smart contract, DeFi, NFT, and security skills.',
  keywords: [
    'Ethereum',
    'Claude Code',
    'Solidity',
    'Smart Contracts',
    'DeFi',
    'NFT',
    'Web3',
    'Skills',
  ],
  openGraph: {
    title: 'ETH Skills Dashboard',
    description: 'Community-driven Claude Code skills for Ethereum development',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} min-h-screen bg-background antialiased`}>
        <div className="relative flex min-h-screen flex-col">
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  )
}
