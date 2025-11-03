import type { Metadata } from 'next'
import './globals.css'
import KeyboardShortcutsProvider from '@/components/providers/KeyboardShortcutsProvider'

export const metadata: Metadata = {
  title: 'University Website - Excellence in Education',
  description: 'A modern, comprehensive university website featuring academic programs, events, facilities, and student services.',
  keywords: 'university, education, academic programs, courses, events, facilities, student services',
  authors: [{ name: 'University Web Team' }],
  openGraph: {
    title: 'University Website - Excellence in Education',
    description: 'A modern, comprehensive university website featuring academic programs, events, facilities, and student services.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        <KeyboardShortcutsProvider>
          {children}
        </KeyboardShortcutsProvider>
      </body>
    </html>
  )
}
