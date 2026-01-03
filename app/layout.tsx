import './globals.css'
import { Inter } from 'next/font/google'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'Crowd2Stage - From Crowd Demand to Live Stage',
  description: 'AI-powered platform that aggregates customer demand to bring artists from crowd requests to live stage performances',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  )
}