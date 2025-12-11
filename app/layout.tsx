import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Brain Boost Games - Sharpen Your Mind!',
  description: 'Fun educational games to improve memory, focus, and cognitive skills',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
