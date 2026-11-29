import type { Metadata, Viewport } from "next"
import { Fraunces, Instrument_Sans } from "next/font/google"

import "./globals.css"
import { cn } from "@/lib/utils"

// Fraunces (SOFT axis) matches the logo's rounded, heavy letters; Instrument Sans keeps body text quiet.
const display = Fraunces({
  subsets: ["latin"],
  axes: ["SOFT", "WONK", "opsz"],
  variable: "--font-display",
  display: "swap",
})

const sans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Açaí da Barra São Dimas · Açaí & Sorvete em São José dos Campos",
  description:
    "Açaí e sorvete no Jd. São Dimas, São José dos Campos. Chega, monta seu pote e se joga nos toppings. Vem ser Barra Lover.",
  openGraph: {
    title: "Açaí da Barra São Dimas",
    description: "Açaí & Sorvete no Jd. São Dimas, São José dos Campos.",
    images: ["/img/hero.webp"],
    locale: "pt_BR",
    type: "website",
  },
}

export const viewport: Viewport = {
  themeColor: "#2a0a1f",
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={cn("antialiased", sans.variable, display.variable, "font-sans")}>
      <body>{children}</body>
    </html>
  )
}
