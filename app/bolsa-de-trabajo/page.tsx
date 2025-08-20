"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Heart, Users, GraduationCap, Star, Upload, Mail, Phone, MapPin, Clock, CheckCircle } from "lucide-react"
import { useState } from "react"

export default function BolsaDeTrabajoPage() {
  const [formData, setFormData] = useState({
    nombre: "",
    email: "",
    telefono: "",
    posicion: "",
    experiencia: "",
    mensaje: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log("Form submitted:", formData)
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section
        className="relative py-20 overflow-hidden"
        style={{ background: "linear-gradient(to right, #B3CFE8, #0067AC)" }}
      >
        <div className="absolute inset-0">
          <div className="absolute top-10 left-10 w-16 h-16 bg-white/20 rounded-full animate-float"></div>
          <div
            className="absolute top-32 right-20 w-12 h-12 bg-white/30 rounded-full animate-float"
            style={{ animationDelay: "1s" }}
          ></div>
          <div
            className="absolute bottom-20 left-1/4 w-20 h-20 bg-white/10 rounded-full animate-float"
            style={{ animationDelay: "2s" }}
          ></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-6 bg-white/20 text-white border-none font-nunito font-semibold">
              <Heart className="w-4 h-4 mr-2" />
              Únete a nuestro equipo
            </Badge>
            <h1 className="text-4xl lg:text-6xl font-quicksand font-bold text-white mb-6 leading-tight">
              Bolsa de Trabajo
            </h1>
            <p className="text-xl text-white/90 leading-relaxed font-nunito max-w-3xl mx-auto mb-8">
              ¿Quieres formar parte de nuestro equipo? En Predelta buscamos profesionales apasionados por la educación
              infantil. Envía tu CV o postula a las oportunidades laborales.
            </p>
          </div>
        </div>
      </section>

      {/* Por qué trabajar con nosotros */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-quicksand font-bold text-[#0067AC] mb-4">
              ¿Por qué trabajar en Predelta?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto font-nunito">
              Somos más que un preescolar, somos una familia comprometida con la excelencia educativa
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            <Card className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg hover:-translate-y-2 bg-gradient-to-br from-[#B3CFE8]/20 to-[#B3CFE8]/40">
              <CardContent className="p-8 text-center">
                <div className="w-20 h-20 bg-[#0067AC]/20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                  <GraduationCap className="w-10 h-10 text-[#0067AC]" />
                </div>
                <h3 className="text-xl font-quicksand font-bold text-[#0067AC] mb-4">Crecimiento Profesional</h3>
                <p className="text-gray-600 font-nunito">
                  Oportunidades de capacitación continua y desarrollo profesional en metodologías educativas
                  innovadoras.
                </p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg hover:-translate-y-2 bg-gradient-to-br from-[#ED1C29]/10 to-[#ED1C29]/20">
              <CardContent className="p-8 text-center">
                <div className="w-20 h-20 bg-[#ED1C29]/20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                  <Heart className="w-10 h-10 text-[#ED1C29]" />
                </div>
                <h3 className="text-xl font-quicksand font-bold text-[#0067AC] mb-4">Ambiente Familiar</h3>
                <p className="text-gray-600 font-nunito">
                  Trabajamos en un ambiente cálido y colaborativo donde cada miembro del equipo es valorado y respetado.
                </p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg hover:-translate-y-2 bg-gradient-to-br from-[#B3CFE8]/20 to-[#B3CFE8]/40">
              <CardContent className="p-8 text-center">
                <div className="w-20 h-20 bg-[#0067AC]/20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                  <Users className="w-10 h-10 text-[#0067AC]" />
                </div>
                <h3 className="text-xl font-quicksand font-bold text-[#0067AC] mb-4">Impacto Significativo</h3>
                <p className="text-gray-600 font-nunito">
                  Contribuye al desarrollo integral de los niños en sus primeros años, creando bases sólidas para su
                  futuro.
                </p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg hover:-translate-y-2 bg-gradient-to-br from-[#ED1C29]/10 to-[#ED1C29]/20">
              <CardContent className="p-8 text-center">
                <div className="w-20 h-20 bg-[#ED1C29]/20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                  <Star className="w-10 h-10 text-[#ED1C29]" />
                </div>
                <h3 className="text-xl font-quicksand font-bold text-[#0067AC] mb-4">Metodología Innovadora</h3>
                <p className="text-gray-600 font-nunito">
                  Trabaja con metodologías educativas de vanguardia como SEAM Learning y programas bilingües.
                </p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg hover:-translate-y-2 bg-gradient-to-br from-[#B3CFE8]/20 to-[#B3CFE8]/40">
              <CardContent className="p-8 text-center">
                <div className="w-20 h-20 bg-[#0067AC]/20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                  <CheckCircle className="w-10 h-10 text-[#0067AC]" />
                </div>
                <h3 className="text-xl font-quicksand font-bold text-[#0067AC] mb-4">Estabilidad Laboral</h3>
                <p className="text-gray-600 font-nunito">
                  Más de 30 años de trayectoria nos respaldan como una institución sólida y confiable.
                </p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg hover:-translate-y-2 bg-gradient-to-br from-[#ED1C29]/10 to-[#ED1C29]/20">
              <CardContent className="p-8 text-center">
                <div className="w-20 h-20 bg-[#ED1C29]/20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                  <Clock className="w-10 h-10 text-[#ED1C29]" />
                </div>
                <h3 className="text-xl font-quicksand font-bold text-[#0067AC] mb-4">Horarios Flexibles</h3>
                <p className="text-gray-600 font-nunito">
                  Horarios que permiten el equilibrio entre la vida personal y profesional.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Formulario de Postulación */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-quicksand font-bold text-[#0067AC] mb-4">Postúlate Ahora</h2>
              <p className="text-xl text-gray-600 font-nunito">
                Completa el formulario y adjunta tu CV para formar parte de nuestro equipo
              </p>
            </div>

            <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-xl">
              <CardContent className="p-8">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-quicksand font-bold text-[#0067AC] mb-2">
                        Nombre Completo *
                      </label>
                      <Input
                        type="text"
                        value={formData.nombre}
                        onChange={(e) => handleInputChange("nombre", e.target.value)}
                        className="bg-white/50 border-[#B3CFE8]/50 text-[#0067AC] font-nunito"
                        placeholder="Tu nombre completo"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-quicksand font-bold text-[#0067AC] mb-2">
                        Correo Electrónico *
                      </label>
                      <Input
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleInputChange("email", e.target.value)}
                        className="bg-white/50 border-[#B3CFE8]/50 text-[#0067AC] font-nunito"
                        placeholder="tu@email.com"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-quicksand font-bold text-[#0067AC] mb-2">Teléfono *</label>
                      <Input
                        type="tel"
                        value={formData.telefono}
                        onChange={(e) => handleInputChange("telefono", e.target.value)}
                        className="bg-white/50 border-[#B3CFE8]/50 text-[#0067AC] font-nunito"
                        placeholder="(04) 123-4567"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-quicksand font-bold text-[#0067AC] mb-2">
                        Posición de Interés *
                      </label>
                      <Select value={formData.posicion} onValueChange={(value) => handleInputChange("posicion", value)}>
                        <SelectTrigger className="bg-white/50 border-[#B3CFE8]/50 text-[#0067AC] font-nunito">
                          <SelectValue placeholder="Selecciona una posición" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="maestra-inicial-i">Maestra de Inicial I</SelectItem>
                          <SelectItem value="maestra-inicial-ii">Maestra de Inicial II</SelectItem>
                          <SelectItem value="asistente-aula">Asistente de Aula</SelectItem>
                          <SelectItem value="psicologa">Psicóloga Educativa</SelectItem>
                          <SelectItem value="coordinadora">Coordinadora Académica</SelectItem>
                          <SelectItem value="otra">Otra posición</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-quicksand font-bold text-[#0067AC] mb-2">
                      Años de Experiencia
                    </label>
                    <Select
                      value={formData.experiencia}
                      onValueChange={(value) => handleInputChange("experiencia", value)}
                    >
                      <SelectTrigger className="bg-white/50 border-[#B3CFE8]/50 text-[#0067AC] font-nunito">
                        <SelectValue placeholder="Selecciona tu experiencia" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="sin-experiencia">Sin experiencia</SelectItem>
                        <SelectItem value="1-2-anos">1-2 años</SelectItem>
                        <SelectItem value="3-5-anos">3-5 años</SelectItem>
                        <SelectItem value="6-10-anos">6-10 años</SelectItem>
                        <SelectItem value="mas-10-anos">Más de 10 años</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <label className="block text-sm font-quicksand font-bold text-[#0067AC] mb-2">
                      Mensaje Adicional
                    </label>
                    <Textarea
                      value={formData.mensaje}
                      onChange={(e) => handleInputChange("mensaje", e.target.value)}
                      className="bg-white/50 border-[#B3CFE8]/50 text-[#0067AC] font-nunito min-h-[120px]"
                      placeholder="Cuéntanos por qué te gustaría trabajar con nosotros..."
                    />
                  </div>

                  <div className="border-2 border-dashed border-[#B3CFE8]/50 rounded-lg p-8 text-center bg-[#B3CFE8]/10">
                    <Upload className="w-12 h-12 text-[#0067AC] mx-auto mb-4" />
                    <h4 className="font-quicksand font-bold text-[#0067AC] mb-2">Adjunta tu CV</h4>
                    <p className="text-sm text-gray-600 font-nunito mb-4">
                      Arrastra y suelta tu archivo aquí o haz clic para seleccionar
                    </p>
                    <Button
                      type="button"
                      variant="outline"
                      className="border-[#0067AC] text-[#0067AC] hover:bg-[#0067AC]/10 font-nunito font-semibold bg-transparent"
                    >
                      Seleccionar Archivo
                    </Button>
                    <p className="text-xs text-gray-500 font-nunito mt-2">
                      Formatos aceptados: PDF, DOC, DOCX (máx. 5MB)
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
                    <Button
                      type="submit"
                      size="lg"
                      className="bg-[#ED1C29] hover:bg-[#ED1C29]/90 text-white font-nunito font-bold text-lg px-10 py-4 rounded-full shadow-xl hover:shadow-2xl transition-all transform hover:scale-105"
                    >
                      <Heart className="mr-3 w-6 h-6" />
                      ENVIAR POSTULACIÓN
                    </Button>
                    <Button
                      type="button"
                      size="lg"
                      variant="outline"
                      className="border-2 border-[#0067AC] text-[#0067AC] hover:bg-[#0067AC]/10 rounded-full font-nunito font-semibold text-lg px-8 py-4 bg-transparent"
                    >
                      <Mail className="mr-3 w-6 h-6" />
                      Enviar por Email
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Información de Contacto */}
      <section className="py-20 bg-[#EAEAEA]/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl lg:text-4xl font-quicksand font-bold text-[#0067AC] mb-6">¿Tienes Preguntas?</h2>
            <p className="text-xl text-gray-600 mb-12 font-nunito">
              Contáctanos para resolver cualquier duda sobre las vacantes disponibles
            </p>

            <div className="grid md:grid-cols-3 gap-8">
              <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg text-center">
                <CardContent className="p-6">
                  <div className="w-16 h-16 bg-[#B3CFE8]/30 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Phone className="w-8 h-8 text-[#0067AC]" />
                  </div>
                  <h4 className="font-quicksand font-bold text-[#0067AC] mb-2">Teléfono</h4>
                  <p className="text-gray-600 font-nunito">(04) 123-4567</p>
                  <p className="text-sm text-gray-500 font-nunito">Lun - Vie: 8:00 AM - 4:00 PM</p>
                </CardContent>
              </Card>

              <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg text-center">
                <CardContent className="p-6">
                  <div className="w-16 h-16 bg-[#B3CFE8]/30 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Mail className="w-8 h-8 text-[#0067AC]" />
                  </div>
                  <h4 className="font-quicksand font-bold text-[#0067AC] mb-2">Email</h4>
                  <p className="text-gray-600 font-nunito">rrhh@predelta.edu.ec</p>
                  <p className="text-sm text-gray-500 font-nunito">Respuesta en 24-48 horas</p>
                </CardContent>
              </Card>

              <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg text-center">
                <CardContent className="p-6">
                  <div className="w-16 h-16 bg-[#B3CFE8]/30 rounded-full flex items-center justify-center mx-auto mb-4">
                    <MapPin className="w-8 h-8 text-[#0067AC]" />
                  </div>
                  <h4 className="font-quicksand font-bold text-[#0067AC] mb-2">Ubicación</h4>
                  <p className="text-gray-600 font-nunito">Km 12.5 Vía Puntilla-Samborondón</p>
                  <p className="text-sm text-gray-500 font-nunito">Guayaquil, Ecuador</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
