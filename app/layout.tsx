import type React from "react"
import type { Metadata } from "next"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import { Noto_Sans } from "next/font/google"

const noto = Noto_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-noto",
  display: "swap",
})

export const metadata: Metadata = {
  title: "VSCode IDE",
  description: "Professional code editor IDE built with Next.js",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`dark font-noto ${noto.variable}`}>
      <body className="font-noto antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
