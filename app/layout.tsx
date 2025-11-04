import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'
import { SavedJobsProvider } from '@/components/saved-jobs-provider'

export const metadata: Metadata = {
  title: 'Udaan applicant',
  description: 'Created with Udaan',

}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        <SavedJobsProvider>{children}</SavedJobsProvider>
        <Analytics />
      </body>
    </html>
  )
}
