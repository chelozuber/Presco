import type React from "react"
import type { Metadata } from "next"
import "./globals.css"
import Header from "@/components/header"
import Footer from "@/components/footer"

export const metadata: Metadata = {
  title: "Unidad Educativa Presco - Un lugar donde crecer con amor y creatividad",
  description:
    "Educación inicial bilingüe en Guayaquil. Un espacio cálido y seguro donde los niños desarrollan su potencial a través del juego, la creatividad y el amor. Metodología SEAM Learning.",
  keywords: "educación inicial, preescolar Guayaquil, educación bilingüe, SEAM Learning, desarrollo infantil",
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body className="font-steradian">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
