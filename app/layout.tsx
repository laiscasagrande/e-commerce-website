import './globals.css'
import { Montserrat } from 'next/font/google'

const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['400', '700', '900'], // pode ajustar
})

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {


  return (
    <html lang="en">
      <head><meta name="viewport" content="width=device-width, initial-scale=1.0" /></head>
      <body className={montserrat.className}>{children}</body>
    </html>
  )
}