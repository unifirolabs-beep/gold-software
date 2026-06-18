"use client"

import * as React from "react"
import { useStore } from "@/lib/store"
import { Plus_Jakarta_Sans, Cormorant_Garamond } from "next/font/google"
import { ToastProvider } from "@/components/Toast"
import "./globals.css"

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-jakarta-sans",
})

const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-cormorant-garamond",
})

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const seedInitialData = useStore((s) => s.seedInitialData)

  React.useEffect(() => {
    seedInitialData()
  }, [seedInitialData])

  return (
    <html lang="en" className={`h-full antialiased select-none ${plusJakartaSans.variable} ${cormorantGaramond.variable}`}>
      <body className="min-h-screen bg-[#fcfcfd] text-[#111111] transition-colors select-none antialiased">
        <ToastProvider>
          {children}
        </ToastProvider>
      </body>
    </html>
  )
}

