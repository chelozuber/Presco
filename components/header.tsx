"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Menu, Phone, Mail } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)

  const navigation = [
    { name: "Inicio", href: "/" },
    { name: "Nosotros", href: "/quienes-somos" },
    { name: "Proyectos", href: "/proyectos" },
    { name: "Siempre Familia", href: "/siempre-familia" },
    { name: "Rincón Familiar", href: "/rincon-familiar" },
    { name: "Bolsa de Trabajo", href: "/bolsa-de-trabajo" },
    { name: "Admisiones", href: "/admisiones" },
    { name: "Contacto", href: "/contacto" },
  ]

  useEffect(() => {
    const addPaddingToFirstContainer = () => {
      const header = document.querySelector('[data-header="main"]') as HTMLElement
      const topBar = document.querySelector('[data-header="topbar"]') as HTMLElement
      const firstContainer = document.querySelector("main > div > section:first-child") as HTMLElement

      if (header && topBar && firstContainer) {
        const headerHeight = header.offsetHeight + topBar.offsetHeight
        firstContainer.style.paddingTop = `${headerHeight + 32}px`
      }
    }

    addPaddingToFirstContainer()
    window.addEventListener("resize", addPaddingToFirstContainer)
    setTimeout(addPaddingToFirstContainer, 100)

    return () => window.removeEventListener("resize", addPaddingToFirstContainer)
  }, [])

  return (
    <>
      {/* Top Bar */}
      <div
        data-header="topbar"
        className="py-2 hidden md:block fixed top-0 left-0 right-0 z-50"
        style={{ background: "linear-gradient(to right, #B3CFE8, #0067AC)" }}
      >
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center text-sm font-nunito">
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-white" />
                <span className="text-white">(04) 123-4567</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-white" />
                <span className="text-white">info@presco.edu.ec</span>
              </div>
            </div>
            <div className="text-sm text-white">Guayaquil, Ecuador | Un lugar donde crecer con amor</div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header
        data-header="main"
        className="shadow-lg sticky top-8  md:top-8 z-40"
        style={{ background: "linear-gradient(to right, #B3CFE8, #0067AC)" }}
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3">
  <div className="w-20 h-20 flex items-center justify-center"> {/* Aumenté de w-12 h-12 a w-20 h-20 */}
    <Image 
      src="/logo-predelta.png" 
      alt="Presco Logo" 
      width={68}    // Aumenté de 48 a 80
      height={68}   // Aumenté de 48 a 80
      className="object-contain"
    />
  </div>
</Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-1">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="px-4 py-2 text-sm font-nunito font-semibold text-white hover:text-white/80 hover:bg-white/10 rounded-full transition-colors"
                >
                  {item.name}
                </Link>
              ))}
            </nav>

            {/* Mobile Menu Button */}
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild className="lg:hidden">
                <Button variant="ghost" size="icon" className="text-white hover:bg-white/10">
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-80 bg-predelta-light-beige">
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 flex items-center justify-center">
                      <Image
                        src="/logo-presco.png"
                        alt="Presco Logo"
                        width={40}
                        height={40}
                        className="object-contain"
                      />
                    </div>
                    <div>
                      <h2 className="font-quicksand font-bold text-predelta-logo-blue">U.E. Presco</h2>
                    </div>
                  </div>
                </div>

                <nav className="space-y-2">
                  {navigation.map((item) => (
                    <Link
                      key={item.name}
                      href={item.href}
                      className="block px-4 py-3 text-predelta-logo-blue hover:bg-white/50 hover:text-predelta-pastel-blue rounded-full transition-colors font-nunito font-semibold"
                      onClick={() => setIsOpen(false)}
                    >
                      {item.name}
                    </Link>
                  ))}
                </nav>

                <div className="mt-6 space-y-3 text-sm text-predelta-logo-blue font-nunito">
                  <div className="flex items-center gap-2">
                    <Phone className="w-4 h-4" />
                    <span>(04) 123-4567</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail className="w-4 h-4" />
                    <span>info@presco.edu.ec</span>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>
    </>
  )
}
