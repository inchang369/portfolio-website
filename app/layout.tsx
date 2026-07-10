import React from "react"
import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { ThemeProvider } from '@/components/theme-provider'
import { Toaster } from 'sonner'
import './globals.css'

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'Soksan Phork | Backend Developer',
  description: 'Backend Developer Intern specializing in NestJS, ASP.NET Core, and Laravel. Building modern web applications with efficient solutions.',
  generator: 'v0.app',
  keywords: [
    'Backend Developer',
    'NestJS',
    'ASP.NET Core',
    'Laravel',
    'TypeScript',
    'Phork Soksan',
    'Soksan',
    'Portfolio',
    'Software Engineer',
    'Cambodia'
  ],
  authors: [{ name: 'Phork Soksan' }],
  creator: 'Phork Soksan',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://soksan.dev',
    title: 'Soksan Phork | Backend Developer',
    description: 'Backend Developer Intern specializing in NestJS, ASP.NET Core, and Laravel. Building modern web applications with efficient solutions.',
    siteName: 'Soksan Phork Portfolio',
    images: [
      {
        url: '/profile-picture-v2.png',
        width: 1200,
        height: 630,
        alt: 'Soksan Phork Profile',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Soksan Phork | Backend Developer',
    description: 'Backend Developer Intern specializing in NestJS, ASP.NET Core, and Laravel. Building modern web applications with efficient solutions.',
    images: ['/profile-picture-v2.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [
      {
        url: '/buddha-logo.jpg',
      },
    ],
    apple: '/buddha-logo.jpg',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          {children}
          <Toaster position="bottom-right" richColors />
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}

