import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Phone, Mail, MapPin, Clock, Facebook, Instagram, MessageSquare, Heart } from "lucide-react"

export default function ContactoPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20" style={{ background: "linear-gradient(to right, #B3CFE8, #0067AC)" }}>
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-6 bg-white/20 text-white border-none font-nunito font-semibold">
              Estamos aquí para ti
            </Badge>
            <h1 className="text-4xl lg:text-6xl font-quicksand font-bold text-white mb-6">Contáctanos</h1>
            <p className="text-xl text-white/90 leading-relaxed font-nunito">
              Estamos para ayudarte con cualquier consulta
            </p>
          </div>
        </div>
      </section>

      {/* Información de Contacto */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-quicksand font-bold text-[#0067AC] mb-4">
              Información de Contacto
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg hover:-translate-y-2 bg-gradient-to-br from-white to-[#B3CFE8]/30">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-[#B3CFE8]/40 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                  <MapPin className="w-8 h-8 text-[#0067AC]" />
                </div>
                <h3 className="text-xl font-quicksand font-bold text-[#0067AC] mb-4">Dirección</h3>
                <p className="text-gray-600 font-nunito leading-relaxed">
                  Kilómetro 12.5 Vía Puntilla-Samborondón
                  <br />
                  Guayaquil, Guayas
                  <br />
                  Ecuador
                </p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg hover:-translate-y-2 bg-gradient-to-br from-white to-[#ED1C29]/10">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-[#ED1C29]/20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                  <Phone className="w-8 h-8 text-[#0067AC]" />
                </div>
                <h3 className="text-xl font-quicksand font-bold text-[#0067AC] mb-4">Teléfono</h3>
                <p className="text-gray-600 font-nunito leading-relaxed">
                  (04) 123-4567
                  <br />
                  (04) 987-6543
                  <br />
                  WhatsApp: +593 99 123 4567
                </p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg hover:-translate-y-2 bg-gradient-to-br from-white to-[#B3CFE8]/30">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-[#B3CFE8]/40 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                  <Mail className="w-8 h-8 text-[#0067AC]" />
                </div>
                <h3 className="text-xl font-quicksand font-bold text-[#0067AC] mb-4">Email</h3>
                <p className="text-gray-600 font-nunito leading-relaxed">
                  info@predelta.edu.ec
                  <br />
                  admisiones@predelta.edu.ec
                  <br />
                  direccion@predelta.edu.ec
                </p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg hover:-translate-y-2 bg-gradient-to-br from-white to-[#EAEAEA]/50">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-[#EAEAEA]/60 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                  <Clock className="w-8 h-8 text-[#0067AC]" />
                </div>
                <h3 className="text-xl font-quicksand font-bold text-[#0067AC] mb-4">Horarios</h3>
                <p className="text-gray-600 font-nunito leading-relaxed">
                  Lunes a Viernes
                  <br />
                  7:00 AM - 4:00 PM
                  <br />
                  Sábados: 8:00 AM - 12:00 PM
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Mapa y Formulario */}
      <section className="py-20 bg-[#EAEAEA]/30">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Ubicación y Mapa */}
            <div>
              <h2 className="text-3xl font-quicksand font-bold text-[#0067AC] mb-6">Ubicación</h2>
              <p className="text-lg text-gray-700 mb-8 font-nunito leading-relaxed">
                Nos encontramos en una ubicación privilegiada en la vía Puntilla-Samborondón, fácilmente accesible desde
                Guayaquil y zonas aledañas.
              </p>

              {/* Mapa Placeholder */}
              <div className="bg-[#EAEAEA]/50 rounded-2xl p-8 mb-8 text-center">
                <MapPin className="w-16 h-16 text-[#0067AC] mx-auto mb-4" />
                <h3 className="text-xl font-quicksand font-bold text-[#0067AC] mb-2">Mapa Interactivo</h3>
                <p className="text-gray-600 font-nunito mb-4">Aquí se integrará el mapa de Google Maps</p>
                <Button className="bg-[#0067AC] hover:bg-[#0067AC]/90 text-white font-nunito font-semibold rounded-full">
                  Ver en Google Maps
                </Button>
              </div>

              {/* Cómo llegar */}
              <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="font-quicksand text-[#0067AC]">¿Cómo llegar?</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4 font-nunito text-gray-600">
                    <div>
                      <h4 className="font-semibold text-[#0067AC] mb-2">Desde Guayaquil Centro:</h4>
                      <p className="text-sm">Tomar la vía Puntilla-Samborondón, continuar hasta el kilómetro 12.5</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-[#0067AC] mb-2">Desde Samborondón:</h4>
                      <p className="text-sm">Dirigirse hacia Puntilla, el colegio se encuentra en el kilómetro 12.5</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-[#0067AC] mb-2">Transporte público:</h4>
                      <p className="text-sm">Líneas de buses que pasan por la vía Puntilla-Samborondón</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Formulario de Contacto */}
            <div>
              <h2 className="text-3xl font-quicksand font-bold text-[#0067AC] mb-6">Envíanos un mensaje</h2>
              <p className="text-lg text-gray-700 mb-8 font-nunito leading-relaxed">
                Completa el formulario y nos pondremos en contacto contigo lo antes posible.
              </p>

              <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
                <CardContent className="p-8">
                  <form className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[#0067AC] mb-2 font-nunito font-semibold">Nombre completo *</label>
                        <Input
                          className="bg-white border-[#B3CFE8]/50 text-[#0067AC] placeholder:text-gray-500 font-nunito"
                          placeholder="Tu nombre completo"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-[#0067AC] mb-2 font-nunito font-semibold">Teléfono *</label>
                        <Input
                          className="bg-white border-[#B3CFE8]/50 text-[#0067AC] placeholder:text-gray-500 font-nunito"
                          placeholder="Tu número de teléfono"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[#0067AC] mb-2 font-nunito font-semibold">
                        Correo electrónico *
                      </label>
                      <Input
                        type="email"
                        className="bg-white border-[#B3CFE8]/50 text-[#0067AC] placeholder:text-gray-500 font-nunito"
                        placeholder="tu@email.com"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-[#0067AC] mb-2 font-nunito font-semibold">Tipo de consulta</label>
                      <Select>
                        <SelectTrigger className="bg-white border-[#B3CFE8]/50 text-[#0067AC] font-nunito">
                          <SelectValue placeholder="Selecciona el tipo de consulta" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="admisiones">Admisiones</SelectItem>
                          <SelectItem value="informacion">Información general</SelectItem>
                          <SelectItem value="proyectos">Proyectos especiales</SelectItem>
                          <SelectItem value="visita">Agendar visita</SelectItem>
                          <SelectItem value="otros">Otros</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <label className="block text-[#0067AC] mb-2 font-nunito font-semibold">Mensaje *</label>
                      <Textarea
                        className="bg-white border-[#B3CFE8]/50 text-[#0067AC] placeholder:text-gray-500 font-nunito"
                        placeholder="Cuéntanos cómo podemos ayudarte..."
                        rows={5}
                        required
                      />
                    </div>

                    <Button className="w-full bg-[#0067AC] hover:bg-[#0067AC]/90 text-white font-nunito font-semibold rounded-full">
                      <Heart className="w-4 h-4 mr-2" />
                      Enviar mensaje
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Admisiones y Redes Sociales */}
      <section className="py-20 bg-[#ED1C29]/5">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Admisiones */}
            <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="font-quicksand text-[#0067AC] text-2xl">Admisiones 2024</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 mb-6 font-nunito leading-relaxed">
                  ¿Interesado en que tu hijo forme parte de nuestra familia educativa? Te acompañamos en todo el
                  proceso.
                </p>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-[#0067AC] rounded-full flex items-center justify-center">
                      <span className="text-white text-sm">📋</span>
                    </div>
                    <div>
                      <h4 className="font-nunito font-semibold text-[#0067AC]">Proceso de admisiones</h4>
                      <p className="text-sm text-gray-600 font-nunito">Conoce los pasos y requisitos</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-[#0067AC] rounded-full flex items-center justify-center">
                      <span className="text-white text-sm">📅</span>
                    </div>
                    <div>
                      <h4 className="font-nunito font-semibold text-[#0067AC]">Calendario de inscripciones</h4>
                      <p className="text-sm text-gray-600 font-nunito">Fechas importantes del proceso</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-[#0067AC] rounded-full flex items-center justify-center">
                      <span className="text-white text-sm">📞</span>
                    </div>
                    <div>
                      <h4 className="font-nunito font-semibold text-[#0067AC]">Contacto especializado</h4>
                      <p className="text-sm text-gray-600 font-nunito">admisiones@predelta.edu.ec</p>
                    </div>
                  </div>
                </div>
                <Button className="w-full mt-6 bg-[#0067AC] hover:bg-[#0067AC]/90 text-white font-nunito font-semibold rounded-full">
                  Ver proceso de admisiones
                </Button>
              </CardContent>
            </Card>

            {/* Redes Sociales */}
            <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="font-quicksand text-[#0067AC] text-2xl">Síguenos</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 mb-6 font-nunito leading-relaxed">
                  Mantente conectado con nuestra comunidad educativa y no te pierdas ninguna novedad.
                </p>
                <div className="space-y-4">
                  <div className="flex items-center gap-4 p-4 bg-[#EAEAEA]/30 rounded-xl hover:bg-[#EAEAEA]/50 transition-colors cursor-pointer">
                    <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center">
                      <Facebook className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-nunito font-semibold text-[#0067AC]">Facebook</h4>
                      <p className="text-sm text-gray-600 font-nunito">@predeltaecuador</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 p-4 bg-[#EAEAEA]/30 rounded-xl hover:bg-[#EAEAEA]/50 transition-colors cursor-pointer">
                    <div className="w-12 h-12 bg-pink-500 rounded-full flex items-center justify-center">
                      <Instagram className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-nunito font-semibold text-[#0067AC]">Instagram</h4>
                      <p className="text-sm text-gray-600 font-nunito">@predelta_ecuador</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 p-4 bg-[#EAEAEA]/30 rounded-xl hover:bg-[#EAEAEA]/50 transition-colors cursor-pointer">
                    <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
                      <MessageSquare className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-nunito font-semibold text-[#0067AC]">WhatsApp</h4>
                      <p className="text-sm text-gray-600 font-nunito">+593 99 123 4567</p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 p-4 bg-[#B3CFE8]/30 rounded-xl">
                  <h5 className="font-nunito font-semibold text-[#0067AC] mb-2">¡Comparte nuestros momentos!</h5>
                  <p className="text-sm text-gray-600 font-nunito">
                    Etiquétanos en tus fotos y usa #PredeltaFamilia para aparecer en nuestras redes.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  )
}
