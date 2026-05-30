import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Happy 22nd Birthday Shruthi ✨',
  description: 'A beautiful, personalized birthday experience for Shruthi',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=Poppins:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="bg-gradient-dreamy">{children}</body>
    </html>
  )
}
