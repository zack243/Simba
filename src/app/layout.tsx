import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { LanguageProvider } from '@/context/LanguageContext'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'SIMBA Smart TV - L\'expérience TV qui transforme votre salon',
  description: 'Découvrez les téléviseurs SIMBA : Smart TV Android, 4K UHD, qualité d\'image exceptionnelle. Une expérience TV premium pour toute la famille.',
  keywords: 'SIMBA, TV, Smart TV, Android TV, 4K UHD, téléviseur, RDC, Congo',
  authors: [{ name: 'SIMBA TV' }],
  openGraph: {
    title: 'SIMBA Smart TV',
    description: 'L\'expérience TV qui transforme votre salon',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr" className="scroll-smooth">
      <body className={inter.className}>
        <LanguageProvider>
          {children}
        </LanguageProvider>
      </body>
    </html>
  )
}
