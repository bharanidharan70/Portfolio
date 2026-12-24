import type { Metadata } from 'next'
import { Manrope } from 'next/font/google'
import './globals.css'

const manrope = Manrope({ subsets: ['latin'], variable: '--font-sans' })

const title = 'Bharanidharan M | UI/UX Designer & WordPress Developer'
const description = 'UI/UX designer and WordPress developer at Ladybird Web Solution. Case studies in mobile apps and enterprise helpdesk design.'

export const metadata: Metadata = {
  title,
  description,
  metadataBase: new URL('https://portfolio-three-peach-msrucjo3ic.vercel.app'),
  openGraph: { title, description, images: ['/assets/profile.jpg'], type: 'website' },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={manrope.variable}>{children}</body>
    </html>
  )
}
