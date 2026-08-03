import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Helena Wong — Designer & Developer',
  description: 'Helena Wong — UI/UX Designer and Frontend Developer.',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
