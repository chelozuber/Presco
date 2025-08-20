import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { CheckCircle, Calendar, FileText, Users, MessageSquare, Download, Phone, Mail } from "lucide-react"

export default function AdmisionesPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20" style={{ background: "linear-gradient(to right, #B3CFE8, #0067AC)" }}>
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-6 bg-white/20 text-white border-none font-nunito font-semibold">
              Admisiones 2026 Abiertas
            </Badge>
            <h1 className="text-4xl lg:text-6xl font-quicksand font-bold text-white mb-6">Admisiones</h1>
            <p className="text-xl text-white/90 leading-relaxed font-nunito">
              Te acompañamos en el proceso de admisión
            </p>
          </div>
        </div>
      </section>

      {/* Proceso Paso a Paso */}
      <section className="py-20 bg-[#EAEAEA]/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-quicksand font-bold text-[#0067AC] mb-4">
              Proceso de Admisión Paso a Paso
            </h2>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="space-y-8">
              {/* Paso 1 */}
              <div className="flex gap-6 items-start">
                <div className="w-12 h-12 bg-[#0067AC] rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold text-lg">1</span>
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <MessageSquare className="w-6 h-6 text-[#0067AC]" />
                    <h3 className="text-2xl font-quicksand font-bold text-[#0067AC]">Información y Orientación</h3>
                  </div>
                  <p className="text-gray-600 mb-4 leading-relaxed font-nunito">
                    Primera consulta donde conocerás nuestra propuesta educativa, metodología SEAM Learning,
                    instalaciones y resolvemos todas tus dudas sobre nuestro proyecto institucional.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="outline" className="border-[#B3CFE8] text-[#0067AC]">
                      Visita guiada
                    </Badge>
                    <Badge variant="outline" className="border-[#B3CFE8] text-[#0067AC]">
                      Presentación institucional
                    </Badge>
                    <Badge variant="outline" className="border-[#B3CFE8] text-[#0067AC]">
                      Resolución de dudas
                    </Badge>
                  </div>
                </div>
              </div>

              {/* Paso 2 */}
              <div className="flex gap-6 items-start">
                <div className="w-12 h-12 bg-[#0067AC] rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold text-lg">2</span>
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <FileText className="w-6 h-6 text-[#0067AC]" />
                    <h3 className="text-2xl font-quicksand font-bold text-[#0067AC]">Solicitud de Admisión</h3>
                  </div>
                  <p className="text-gray-600 mb-4 leading-relaxed font-nunito">
                    Completar la documentación requerida y entregar los formularios de admisión junto con la
                    documentación académica y personal del estudiante.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="outline" className="border-[#B3CFE8] text-[#0067AC]">
                      Formulario de admisión
                    </Badge>
                    <Badge variant="outline" className="border-[#B3CFE8] text-[#0067AC]">
                      Documentos académicos
                    </Badge>
                    <Badge variant="outline" className="border-[#B3CFE8] text-[#0067AC]">
                      Certificados médicos
                    </Badge>
                  </div>
                </div>
              </div>

              {/* Paso 3 */}
              <div className="flex gap-6 items-start">
                <div className="w-12 h-12 bg-[#0067AC] rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold text-lg">3</span>
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <Users className="w-6 h-6 text-[#0067AC]" />
                    <h3 className="text-2xl font-quicksand font-bold text-[#0067AC]">Entrevista Familiar</h3>
                  </div>
                  <p className="text-gray-600 mb-4 leading-relaxed font-nunito">
                    Encuentro personalizado con la familia para conocer expectativas, valores y asegurar la alineación
                    con nuestra filosofía educativa.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="outline" className="border-[#B3CFE8] text-[#0067AC]">
                      Entrevista con padres
                    </Badge>
                    <Badge variant="outline" className="border-[#B3CFE8] text-[#0067AC]">
                      Conocimiento mutuo
                    </Badge>
                    <Badge variant="outline" className="border-[#B3CFE8] text-[#0067AC]">
                      Alineación de valores
                    </Badge>
                  </div>
                </div>
              </div>

              {/* Paso 4 */}
              <div className="flex gap-6 items-start">
                <div className="w-12 h-12 bg-[#0067AC] rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold text-lg">4</span>
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <CheckCircle className="w-6 h-6 text-[#0067AC]" />
                    <h3 className="text-2xl font-quicksand font-bold text-[#0067AC]">Evaluación del Estudiante</h3>
                  </div>
                  <p className="text-gray-600 mb-4 leading-relaxed font-nunito">
                    Actividades lúdicas y apropiadas para la edad que nos permiten conocer el nivel de desarrollo y las
                    necesidades específicas del estudiante.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="outline" className="border-[#B3CFE8] text-[#0067AC]">
                      Evaluación lúdica
                    </Badge>
                    <Badge variant="outline" className="border-[#B3CFE8] text-[#0067AC]">
                      Apropiada para la edad
                    </Badge>
                    <Badge variant="outline" className="border-[#B3CFE8] text-[#0067AC]">
                      Desarrollo integral
                    </Badge>
                  </div>
                </div>
              </div>

              {/* Paso 5 */}
              <div className="flex gap-6 items-start">
                <div className="w-12 h-12 bg-[#0067AC] rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold text-lg">5</span>
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <Calendar className="w-6 h-6 text-[#0067AC]" />
                    <h3 className="text-2xl font-quicksand font-bold text-[#0067AC]">Matrícula</h3>
                  </div>
                  <p className="text-gray-600 mb-4 leading-relaxed font-nunito">
                    Una vez aceptado el estudiante, procedemos con la formalización de la matrícula y la bienvenida
                    oficial a nuestra comunidad educativa Predelta.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="outline" className="border-[#B3CFE8] text-[#0067AC]">
                      Formalización
                    </Badge>
                    <Badge variant="outline" className="border-[#B3CFE8] text-[#0067AC]">
                      Bienvenida oficial
                    </Badge>
                    <Badge variant="outline" className="border-[#B3CFE8] text-[#0067AC]">
                      Integración familiar
                    </Badge>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Fechas Importantes */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-quicksand font-bold text-[#0067AC] mb-4">
              Cronograma de Admisiones 2026
            </h2>
            <p className="text-xl text-gray-600 font-nunito">Fechas importantes para el proceso de admisión</p>
          </div>

          <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
            <Card className="hover:shadow-lg transition-shadow border-[#B3CFE8]/30">
              <CardHeader>
                <CardTitle className="flex items-center gap-3 font-quicksand text-[#0067AC]">
                  <Calendar className="w-6 h-6 text-[#0067AC]" />
                  Período de Inscripciones
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600 font-nunito">Inicio de inscripciones:</span>
                    <span className="font-semibold text-[#0067AC]">15 de Enero 2026</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600 font-nunito">Cierre de inscripciones:</span>
                    <span className="font-semibold text-[#0067AC]">15 de Marzo 2026</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600 font-nunito">Evaluaciones:</span>
                    <span className="font-semibold text-[#0067AC]">Marzo - Abril 2026</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow border-[#B3CFE8]/30">
              <CardHeader>
                <CardTitle className="flex items-center gap-3 font-quicksand text-[#0067AC]">
                  <CheckCircle className="w-6 h-6 text-[#0067AC]" />
                  Resultados y Matrícula
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600 font-nunito">Publicación de resultados:</span>
                    <span className="font-semibold text-[#0067AC]">30 de Abril 2026</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600 font-nunito">Período de matrícula:</span>
                    <span className="font-semibold text-[#0067AC]">Mayo 2026</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600 font-nunito">Inicio de clases:</span>
                    <span className="font-semibold text-[#0067AC]">Septiembre 2026</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Requisitos por Nivel */}
      <section className="py-20 bg-[#EAEAEA]/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-quicksand font-bold text-[#0067AC] mb-4">
              Requisitos por Nivel Educativo
            </h2>
            <p className="text-xl text-gray-600 font-nunito">Documentación específica según el nivel al que postula</p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            <Card className="hover:shadow-xl transition-shadow">
              <CardHeader className="bg-[#0067AC] text-white">
                <CardTitle className="text-center font-quicksand">Inicial I (1-2 años)</CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-[#0067AC] mt-0.5 flex-shrink-0" />
                    <span className="text-gray-600 font-nunito">Partida de nacimiento original</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-[#0067AC] mt-0.5 flex-shrink-0" />
                    <span className="text-gray-600 font-nunito">Certificado médico actualizado</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-[#0067AC] mt-0.5 flex-shrink-0" />
                    <span className="text-gray-600 font-nunito">Carnet de vacunas completo</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-[#0067AC] mt-0.5 flex-shrink-0" />
                    <span className="text-gray-600 font-nunito">Cédula de identidad de padres</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-[#0067AC] mt-0.5 flex-shrink-0" />
                    <span className="text-gray-600 font-nunito">Formulario de admisión completo</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="hover:shadow-xl transition-shadow">
              <CardHeader className="bg-[#0067AC] text-white">
                <CardTitle className="text-center font-quicksand">Inicial II (3-4 años)</CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-[#0067AC] mt-0.5 flex-shrink-0" />
                    <span className="text-gray-600 font-nunito">Partida de nacimiento original</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-[#0067AC] mt-0.5 flex-shrink-0" />
                    <span className="text-gray-600 font-nunito">Certificados de institución anterior</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-[#0067AC] mt-0.5 flex-shrink-0" />
                    <span className="text-gray-600 font-nunito">Certificado médico y psicológico</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-[#0067AC] mt-0.5 flex-shrink-0" />
                    <span className="text-gray-600 font-nunito">Carnet de vacunas actualizado</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-[#0067AC] mt-0.5 flex-shrink-0" />
                    <span className="text-gray-600 font-nunito">Informe de desarrollo integral</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="hover:shadow-xl transition-shadow">
              <CardHeader className="bg-[#0067AC] text-white">
                <CardTitle className="text-center font-quicksand">Primero de Básica (5-6 años)</CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-[#0067AC] mt-0.5 flex-shrink-0" />
                    <span className="text-gray-600 font-nunito">Certificado de promoción de Inicial</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-[#0067AC] mt-0.5 flex-shrink-0" />
                    <span className="text-gray-600 font-nunito">Partida de nacimiento original</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-[#0067AC] mt-0.5 flex-shrink-0" />
                    <span className="text-gray-600 font-nunito">Evaluación psicopedagógica</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-[#0067AC] mt-0.5 flex-shrink-0" />
                    <span className="text-gray-600 font-nunito">Certificado médico completo</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-[#0067AC] mt-0.5 flex-shrink-0" />
                    <span className="text-gray-600 font-nunito">Portafolio de trabajos del estudiante</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Formulario de Contacto */}
      <section className="py-20 bg-[#B3CFE8]">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-quicksand font-bold text-[#0067AC] mb-4">
                Solicita Información
              </h2>
              <p className="text-xl text-gray-700 font-nunito">
                Completa el formulario y nos pondremos en contacto contigo
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-12">
              <Card className="bg-white/90 border-0 shadow-lg">
                <CardContent className="p-8">
                  <form className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[#0067AC] mb-2 font-nunito font-semibold">
                          Nombre del Padre/Madre
                        </label>
                        <Input
                          className="bg-white border-[#B3CFE8]/50 text-[#0067AC] placeholder:text-gray-500 font-nunito"
                          placeholder="Tu nombre completo"
                        />
                      </div>
                      <div>
                        <label className="block text-[#0067AC] mb-2 font-nunito font-semibold">Teléfono</label>
                        <Input
                          className="bg-white border-[#B3CFE8]/50 text-[#0067AC] placeholder:text-gray-500 font-nunito"
                          placeholder="Tu número de teléfono"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[#0067AC] mb-2 font-nunito font-semibold">Correo Electrónico</label>
                      <Input
                        type="email"
                        className="bg-white border-[#B3CFE8]/50 text-[#0067AC] placeholder:text-gray-500 font-nunito"
                        placeholder="tu@email.com"
                      />
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[#0067AC] mb-2 font-nunito font-semibold">
                          Nombre del Estudiante
                        </label>
                        <Input
                          className="bg-white border-[#B3CFE8]/50 text-[#0067AC] placeholder:text-gray-500 font-nunito"
                          placeholder="Nombre del niño/a"
                        />
                      </div>
                      <div>
                        <label className="block text-[#0067AC] mb-2 font-nunito font-semibold">Nivel de Interés</label>
                        <Select>
                          <SelectTrigger className="bg-white border-[#B3CFE8]/50 text-[#0067AC] font-nunito">
                            <SelectValue placeholder="Selecciona el nivel" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="inicial1">Inicial I (1-2 años)</SelectItem>
                            <SelectItem value="inicial2">Inicial II (3-4 años)</SelectItem>
                            <SelectItem value="primero">Primero de Básica (5-6 años)</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[#0067AC] mb-2 font-nunito font-semibold">Mensaje</label>
                      <Textarea
                        className="bg-white border-[#B3CFE8]/50 text-[#0067AC] placeholder:text-gray-500 font-nunito"
                        placeholder="Cuéntanos sobre tus expectativas y preguntas..."
                        rows={4}
                      />
                    </div>

                    <Button className="w-full bg-[#0067AC] hover:bg-[#0067AC]/90 text-white font-nunito font-semibold rounded-full">
                      Enviar Solicitud
                    </Button>
                  </form>
                </CardContent>
              </Card>

              <div className="space-y-8">
                <div>
                  <h3 className="text-2xl font-quicksand font-bold text-[#0067AC] mb-6">Información de Contacto</h3>

                  <div className="space-y-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-white/50 rounded-full flex items-center justify-center">
                        <Phone className="w-6 h-6 text-[#0067AC]" />
                      </div>
                      <div>
                        <p className="text-[#0067AC] font-nunito font-semibold">Teléfono</p>
                        <p className="text-gray-700 font-nunito">(04) 123-4567</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-white/50 rounded-full flex items-center justify-center">
                        <Mail className="w-6 h-6 text-[#0067AC]" />
                      </div>
                      <div>
                        <p className="text-[#0067AC] font-nunito font-semibold">Email</p>
                        <p className="text-gray-700 font-nunito">admisiones@predelta.edu.ec</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="text-xl font-quicksand font-bold text-[#0067AC] mb-4">Horarios de Atención</h4>
                  <div className="space-y-2 text-gray-700 font-nunito">
                    <p>Lunes a Viernes: 8:00 AM - 4:00 PM</p>
                    <p>Sábados: 9:00 AM - 1:00 PM</p>
                    <p className="text-sm text-gray-600">*Citas previa coordinación</p>
                  </div>
                </div>

                <div>
                  <h4 className="text-xl font-quicksand font-bold text-[#0067AC] mb-4">Documentos Descargables</h4>
                  <div className="space-y-3">
                    <Button
                      variant="outline"
                      className="w-full justify-start border-[#0067AC]/30 text-[#0067AC] hover:bg-[#0067AC]/10 bg-white/50 font-nunito"
                    >
                      <Download className="w-4 h-4 mr-2" />
                      Formulario de Admisión
                    </Button>
                    <Button
                      variant="outline"
                      className="w-full justify-start border-[#0067AC]/30 text-[#0067AC] hover:bg-[#0067AC]/10 bg-white/50 font-nunito"
                    >
                      <Download className="w-4 h-4 mr-2" />
                      Lista de Requisitos
                    </Button>
                    <Button
                      variant="outline"
                      className="w-full justify-start border-[#0067AC]/30 text-[#0067AC] hover:bg-[#0067AC]/10 bg-white/50 font-nunito"
                    >
                      <Download className="w-4 h-4 mr-2" />
                      Cronograma 2026
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
