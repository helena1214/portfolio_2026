import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Helena Wong — Designer & Developer',
  description: 'Helena Wong — UI/UX Designer and Frontend Developer.',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=DM+Mono:wght@300;400;500&family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,700&family=Rubik:wght@300;400;500&display=swap"
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
