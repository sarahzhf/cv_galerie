import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Sarah Zahaf - CV',
  description: 'Data Analyst · MSc Data for Finance · Albert School × Mines Paris/PSL',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  )
}
