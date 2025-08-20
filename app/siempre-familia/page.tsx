import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Heart, Users, BookOpen, Quote, Phone, Mail, MapPin, Calendar } from "lucide-react"
import Image from "next/image"

export default function SiempreFamiliaPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section
        className="relative py-32 lg:py-40 overflow-hidden"
        style={{ background: "linear-gradient(to right, #B3CFE8, #0067AC)" }}
      >
        <div className="absolute inset-0">
          {/* Decorative elements */}
          <div className="absolute top-10 left-10 w-16 h-16 bg-predelta-light-sky/30 rounded-full animate-float"></div>
          <div
            className="absolute top-32 right-20 w-12 h-12 bg-predelta-pastel-blue/40 rounded-full animate-float"
            style={{ animationDelay: "1s" }}
          ></div>
          <div
            className="absolute bottom-20 left-1/4 w-20 h-20 bg-predelta-light-beige/50 rounded-full animate-float"
            style={{ animationDelay: "2s" }}
          ></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
              <Badge className="mb-6 bg-predelta-light-sky/80 text-predelta-logo-blue border-none font-nunito font-semibold">
                <Heart className="w-4 h-4 mr-2" />
                Siempre Familia
              </Badge>
              <h1 className="text-4xl lg:text-6xl font-quicksand font-bold text-predelta-logo-blue mb-4 leading-tight">
                Más que una escuela, somos familia
              </h1>
              <p className="text-xl text-gray-700 mb-8 max-w-2xl font-nunito leading-relaxed">
                En Presco, creemos que la educación es un trabajo conjunto entre la escuela y la familia. Juntos
                construimos un futuro brillante para nuestros niños, basado en valores, amor y compromiso mutuo.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Button
                  size="lg"
                  className="bg-predelta-logo-blue hover:bg-predelta-logo-blue/90 text-white font-nunito font-semibold rounded-full shadow-lg hover:shadow-xl transition-all"
                >
                  Únete a nuestra familia
                  <Heart className="ml-2 w-5 h-5" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-predelta-logo-blue text-predelta-logo-blue hover:bg-predelta-light-sky/10 bg-transparent rounded-full font-nunito font-semibold shadow-md hover:shadow-lg transition-all"
                >
                  Conocer más
                </Button>
              </div>
            </div>
            <div className="relative">
              <div className="relative bg-white/50 rounded-3xl p-8 shadow-2xl backdrop-blur-sm">
                <Image
                  src="/familias-educacion.png"
                  alt="Familias participando en actividades educativas"
                  width={600}
                  height={500}
                  className="rounded-2xl shadow-lg"
                />
                <div className="absolute -bottom-4 -right-4 bg-predelta-light-sky p-4 rounded-2xl shadow-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-predelta-logo-blue rounded-full flex items-center justify-center">
                      <Users className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="font-quicksand font-bold text-predelta-logo-blue">Juntos</p>
                      <p className="text-sm text-gray-600 font-nunito">Siempre</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Nuestra Filosofía Familiar */}
      <section className="py-32 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-quicksand font-bold text-predelta-logo-blue mb-4">
              Nuestra Filosofía Familiar
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto font-nunito">
              Creemos en la importancia de la familia como pilar fundamental en la educación de nuestros niños
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg hover:-translate-y-2 bg-gradient-to-br from-white to-predelta-light-sky/20">
              <CardContent className="p-8 text-center">
                <div className="w-20 h-20 bg-predelta-light-sky/30 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                  <Heart className="w-10 h-10 text-predelta-logo-blue" />
                </div>
                <h3 className="text-2xl font-quicksand font-bold text-predelta-logo-blue mb-4">Amor Incondicional</h3>
                <p className="text-gray-600 leading-relaxed font-nunito">
                  Cada niño es único y especial. Los amamos tal como son y los acompañamos en su crecimiento con
                  paciencia y dedicación.
                </p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg hover:-translate-y-2 bg-gradient-to-br from-white to-predelta-soft-pink/20">
              <CardContent className="p-8 text-center">
                <div className="w-20 h-20 bg-predelta-soft-pink/30 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                  <Users className="w-10 h-10 text-predelta-logo-blue" />
                </div>
                <h3 className="text-2xl font-quicksand font-bold text-predelta-logo-blue mb-4">Trabajo en Equipo</h3>
                <p className="text-gray-600 leading-relaxed font-nunito">
                  Padres y maestros trabajamos juntos como un equipo unido, compartiendo la responsabilidad de educar y
                  formar a nuestros niños.
                </p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg hover:-translate-y-2 bg-gradient-to-br from-white to-predelta-pastel-blue/20">
              <CardContent className="p-8 text-center">
                <div className="w-20 h-20 bg-predelta-pastel-blue/30 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                  <BookOpen className="w-10 h-10 text-predelta-logo-blue" />
                </div>
                <h3 className="text-2xl font-quicksand font-bold text-predelta-logo-blue mb-4">Valores Compartidos</h3>
                <p className="text-gray-600 leading-relaxed font-nunito">
                  Transmitimos valores cristianos y humanos que fortalecen el carácter y la personalidad de cada
                  estudiante.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonios de Familias */}
      <section className="py-32 bg-predelta-light-beige">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-quicksand font-bold text-predelta-logo-blue mb-4">
              Voces de Nuestra Familia
            </h2>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto font-nunito">
              Escucha lo que dicen las familias que forman parte de nuestra comunidad educativa
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300">
              <CardContent className="p-8">
                <Quote className="w-8 h-8 text-predelta-pastel-blue mb-4" />
                <p className="text-gray-700 mb-6 font-nunito leading-relaxed italic">
                  "Presco no es solo la escuela de mi hija, es nuestra segunda familia. El amor y cuidado que recibe
                  cada día es incomparable."
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-predelta-soft-pink/30 rounded-full flex items-center justify-center">
                    <span className="font-quicksand font-bold text-predelta-logo-blue">L</span>
                  </div>
                  <div>
                    <p className="font-nunito font-semibold text-predelta-logo-blue">Lucía Martínez</p>
                    <p className="text-sm text-gray-600 font-nunito">Mamá de Valentina</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300">
              <CardContent className="p-8">
                <Quote className="w-8 h-8 text-predelta-pastel-blue mb-4" />
                <p className="text-gray-700 mb-6 font-nunito leading-relaxed italic">
                  "La comunicación constante y el apoyo que recibimos como padres nos ha ayudado a crecer junto con
                  nuestro hijo."
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-predelta-light-sky/30 rounded-full flex items-center justify-center">
                    <span className="font-quicksand font-bold text-predelta-logo-blue">R</span>
                  </div>
                  <div>
                    <p className="font-nunito font-semibold text-predelta-logo-blue">Roberto Silva</p>
                    <p className="text-sm text-gray-600 font-nunito">Papá de Mateo</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300 md:col-span-2 lg:col-span-1">
              <CardContent className="p-8">
                <Quote className="w-8 h-8 text-predelta-pastel-blue mb-4" />
                <p className="text-gray-700 mb-6 font-nunito leading-relaxed italic">
                  "Los valores que se viven en Presco se reflejan en casa. Nuestra hija ha crecido con principios
                  sólidos y mucho amor."
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-predelta-pastel-blue/30 rounded-full flex items-center justify-center">
                    <span className="font-quicksand font-bold text-predelta-logo-blue">P</span>
                  </div>
                  <div>
                    <p className="font-nunito font-semibold text-predelta-logo-blue">Patricia Vega</p>
                    <p className="text-sm text-gray-600 font-nunito">Mamá de Camila</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Actividades Familiares */}
      <section className="py-32 bg-predelta-light-sky">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-quicksand font-bold text-predelta-logo-blue mb-4">
              Actividades que Nos Unen
            </h2>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto font-nunito">
              Durante el año organizamos diversas actividades que fortalecen los lazos entre familias y la comunidad
              educativa
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <Card className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg hover:-translate-y-2 bg-white/80 backdrop-blur-sm">
              <CardContent className="p-8">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 bg-predelta-soft-pink/30 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Calendar className="w-8 h-8 text-predelta-logo-blue" />
                  </div>
                  <h3 className="text-2xl font-quicksand font-bold text-predelta-logo-blue">Eventos Especiales</h3>
                </div>
                <ul className="space-y-3 text-gray-600 font-nunito">
                  <li>• Día de la Familia Presco</li>
                  <li>• Festival de Talentos Familiares</li>
                  <li>• Celebraciones Navideñas</li>
                  <li>• Graduaciones y Ceremonias</li>
                  <li>• Picnics y Actividades al Aire Libre</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg hover:-translate-y-2 bg-white/80 backdrop-blur-sm">
              <CardContent className="p-8">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 bg-predelta-pastel-blue/30 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                    <BookOpen className="w-8 h-8 text-predelta-logo-blue" />
                  </div>
                  <h3 className="text-2xl font-quicksand font-bold text-predelta-logo-blue">Talleres para Padres</h3>
                </div>
                <ul className="space-y-3 text-gray-600 font-nunito">
                  <li>• Escuela de Padres MEGs</li>
                  <li>• Talleres de Crianza Positiva</li>
                  <li>• Conferencias con Especialistas</li>
                  <li>• Grupos de Apoyo Familiar</li>
                  <li>• Actividades de Formación Espiritual</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg hover:-translate-y-2 bg-white/80 backdrop-blur-sm">
              <CardContent className="p-8">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 bg-predelta-light-beige/50 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Users className="w-8 h-8 text-predelta-logo-blue" />
                  </div>
                  <h3 className="text-2xl font-quicksand font-bold text-predelta-logo-blue">Participación Activa</h3>
                </div>
                <ul className="space-y-3 text-gray-600 font-nunito">
                  <li>• Comité de Padres de Familia</li>
                  <li>• Voluntariado en Actividades</li>
                  <li>• Apoyo en Proyectos Educativos</li>
                  <li>• Representación en Consejos</li>
                  <li>• Iniciativas de Mejora Continua</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg hover:-translate-y-2 bg-white/80 backdrop-blur-sm">
              <CardContent className="p-8">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 bg-predelta-light-sky/40 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Heart className="w-8 h-8 text-predelta-logo-blue" />
                  </div>
                  <h3 className="text-2xl font-quicksand font-bold text-predelta-logo-blue">Apoyo Mutuo</h3>
                </div>
                <ul className="space-y-3 text-gray-600 font-nunito">
                  <li>• Red de Apoyo entre Familias</li>
                  <li>• Intercambio de Experiencias</li>
                  <li>• Acompañamiento en Dificultades</li>
                  <li>• Celebración de Logros</li>
                  <li>• Construcción de Amistades Duraderas</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Información de Contacto */}
      <section className="py-32 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-quicksand font-bold text-predelta-logo-blue mb-4">
              Mantente Conectado
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto font-nunito">
              Estamos aquí para apoyarte en cada paso del camino educativo de tu hijo
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg hover:-translate-y-2 bg-gradient-to-br from-white to-predelta-light-sky/20">
              <CardContent className="p-8 text-center">
                <div className="w-20 h-20 bg-predelta-light-sky/30 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                  <Phone className="w-10 h-10 text-predelta-logo-blue" />
                </div>
                <h3 className="text-xl font-quicksand font-bold text-predelta-logo-blue mb-4">Teléfono</h3>
                <p className="text-gray-600 font-nunito">(04) 123-4567</p>
                <p className="text-sm text-gray-500 font-nunito mt-2">Lunes a Viernes: 7:00 AM - 5:00 PM</p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg hover:-translate-y-2 bg-gradient-to-br from-white to-predelta-soft-pink/20">
              <CardContent className="p-8 text-center">
                <div className="w-20 h-20 bg-predelta-soft-pink/30 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                  <Mail className="w-10 h-10 text-predelta-logo-blue" />
                </div>
                <h3 className="text-xl font-quicksand font-bold text-predelta-logo-blue mb-4">Email</h3>
                <p className="text-gray-600 font-nunito">info@presco.edu.ec</p>
                <p className="text-sm text-gray-500 font-nunito mt-2">Respuesta en 24 horas</p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg hover:-translate-y-2 bg-gradient-to-br from-white to-predelta-pastel-blue/20">
              <CardContent className="p-8 text-center">
                <div className="w-20 h-20 bg-predelta-pastel-blue/30 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                  <MapPin className="w-10 h-10 text-predelta-logo-blue" />
                </div>
                <h3 className="text-xl font-quicksand font-bold text-predelta-logo-blue mb-4">Ubicación</h3>
                <p className="text-gray-600 font-nunito">Guayaquil, Ecuador</p>
                <p className="text-sm text-gray-500 font-nunito mt-2">Visitas con cita previa</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-32 bg-predelta-pastel-blue">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="mb-8">
              <Heart className="w-16 h-16 text-white mx-auto mb-6 animate-float" />
            </div>
            <h2 className="text-3xl lg:text-5xl font-quicksand font-bold text-white mb-6">
              ¿Listo para ser parte de nuestra familia?
            </h2>
            <p className="text-xl text-white/90 mb-12 leading-relaxed font-nunito max-w-2xl mx-auto">
              En Presco, cada familia es especial y única. Te invitamos a conocer más sobre nuestra propuesta educativa
              y descubrir por qué somos la mejor opción para el crecimiento integral de tu hijo.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-white text-predelta-logo-blue hover:bg-white/90 font-nunito font-semibold rounded-full shadow-lg hover:shadow-xl transition-all"
              >
                Agendar una visita
                <Calendar className="ml-2 w-5 h-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white/10 bg-transparent rounded-full font-nunito font-semibold"
              >
                Más información
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
