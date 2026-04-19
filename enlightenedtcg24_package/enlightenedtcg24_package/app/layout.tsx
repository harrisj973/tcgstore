import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'enlightenedtcg24',
  description: 'Modern TCG storefront for Pokemon, Yu-Gi-Oh!, One Piece, Digimon, and Gundam.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
