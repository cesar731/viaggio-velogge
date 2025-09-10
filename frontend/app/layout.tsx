// app/layout.tsx — ✅ CORREGIDO Y MEJORADO

import type { Metadata } from "next"
import { Inter, JetBrains_Mono } from "next/font/google"
import { Manrope } from "next/font/google"
import { Suspense } from "react"
import { AuthProvider } from "@/contexts/auth-context"
import { CartProvider } from "@/contexts/cart-context"
import { ComparisonProvider } from "@/contexts/comparison-context"
import { Navigation } from "@/components/navigation"
import { CartSidebar } from "@/components/cart/cart-sidebar"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
})

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
})

export const metadata: Metadata = {
  title: "ViaggioVelogge - Portafolio Premium de Automóviles",
  description:
    "Plataforma profesional automotriz con portafolio de vehículos de lujo, tienda de accesorios y asesorías expertas",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es">
      <body className={`font-sans ${inter.variable} ${jetbrainsMono.variable} ${manrope.variable}`}>
        <AuthProvider>
          <CartProvider>
            <ComparisonProvider>
              <div className="flex flex-col min-h-screen">
                {/* Barra de navegación fija en la parte superior */}
                <Navigation />

                {/* Contenido principal con padding-top para no quedar debajo del nav */}
                <main className="flex-1 pt-16 lg:pt-20">
                  <Suspense fallback={null}>{children}</Suspense>
                </main>
              </div>

              {/* Sidebar del carrito - flotante, fuera del flujo del layout principal */}
              <div className="fixed top-4 right-4 z-50">
                <CartSidebar />
              </div>
            </ComparisonProvider>
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  )
}