import { Instagram, Youtube, Phone, Mail, MapPin } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-predelta-soft-pink text-predelta-logo-blue">
      <div className="container mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-12 max-w-7xl mx-auto">
          {/* Logo y Descripción */}
          <div className="lg:col-span-1 flex flex-col">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 flex items-center justify-center">
                <Image src="/logo-predelta.png" alt="Presco Logo" width={80} height={80} className="object-contain" />
              </div>
            </div>
            <p className="text-predelta-logo-blue/80 mb-6 leading-relaxed flex-grow">
              Un lugar donde crecer con amor y creatividad. Más de 30 años acompañando a las familias en la educación
              integral de sus hijos.
            </p>
            <div className="flex gap-4 mt-auto">
              <Link
                href="#"
                className="w-10 h-10 bg-predelta-pastel-blue/20 rounded-full flex items-center justify-center hover:bg-predelta-pastel-blue/30 transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </Link>
              <Link
                href="#"
                className="w-10 h-10 bg-predelta-pastel-blue/20 rounded-full flex items-center justify-center hover:bg-predelta-pastel-blue/30 transition-colors"
              >
                <Youtube className="w-5 h-5" />
              </Link>
            </div>
          </div>

          <div className="flex flex-col">
            <h4 className="text-lg font-bold mb-6">Navegación</h4>
            <ul className="space-y-4 flex-grow">
              <li>
                <Link href="/" className="text-predelta-logo-blue/80 hover:text-predelta-logo-blue transition-colors">
                  Inicio
                </Link>
              </li>
              <li>
                <Link
                  href="/quienes-somos"
                  className="text-predelta-logo-blue/80 hover:text-predelta-logo-blue transition-colors"
                >
                  Nosotros
                </Link>
              </li>
              <li>
                <Link
                  href="/proyectos"
                  className="text-predelta-logo-blue/80 hover:text-predelta-logo-blue transition-colors"
                >
                  Proyectos
                </Link>
              </li>
              <li>
                <Link
                  href="/rincon-familiar"
                  className="text-predelta-logo-blue/80 hover:text-predelta-logo-blue transition-colors"
                >
                  Rincón Familiar
                </Link>
              </li>
              <li>
                <Link
                  href="/bolsa-de-trabajo"
                  className="text-predelta-logo-blue/80 hover:text-predelta-logo-blue transition-colors"
                >
                  Bolsa de Trabajo
                </Link>
              </li>
              <li>
                <Link
                  href="/admisiones"
                  className="text-predelta-logo-blue/80 hover:text-predelta-logo-blue transition-colors"
                >
                  Admisiones
                </Link>
              </li>
              <li>
                <Link
                  href="/contacto"
                  className="text-predelta-logo-blue/80 hover:text-predelta-logo-blue transition-colors"
                >
                  Contacto
                </Link>
              </li>
            </ul>
          </div>

          <div className="flex flex-col">
            <h4 className="text-lg font-bold mb-6">Contacto</h4>
            <div className="space-y-4 flex-grow">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 mt-1 flex-shrink-0" />
                <div>
                  <p className="text-predelta-logo-blue/80">Km 12.5 Vía Puntilla-Samborondón</p>
                  <p className="text-predelta-logo-blue/80">Guayaquil, Ecuador</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5" />
                <p className="text-predelta-logo-blue/80">(04) 123-4567</p>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5" />
                <p className="text-predelta-logo-blue/80">info@presco.edu.ec</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col">
            <h4 className="text-lg font-bold mb-6">Horarios</h4>
            <div className="text-predelta-logo-blue/80 space-y-2 flex-grow">
              <div>
                <p className="font-semibold">Lunes a Viernes</p>
                <p className="text-sm">7:00 AM - 4:00 PM</p>
              </div>
              <div>
                <p className="font-semibold">Sábados</p>
                <p className="text-sm">8:00 AM - 12:00 PM</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-predelta-pastel-blue/20 mt-12 pt-8 max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-predelta-logo-blue/80 text-sm">
              © {currentYear} Unidad Educativa Presco. Todos los derechos reservados.
            </p>
            <div className="flex gap-6 text-sm">
              <Link
                href="/privacidad"
                className="text-predelta-logo-blue/80 hover:text-predelta-logo-blue transition-colors"
              >
                Política de Privacidad
              </Link>
              <Link
                href="/terminos"
                className="text-predelta-logo-blue/80 hover:text-predelta-logo-blue transition-colors"
              >
                Términos de Uso
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
