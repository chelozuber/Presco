import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Heart, Star, Users, Palette, TreePine, Smile, Quote, BookOpen } from "lucide-react"
import Image from "next/image"

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section
        className="relative py-32 lg:py-40 overflow-hidden"
        style={{ background: "linear-gradient(to right, #B3CFE8, #0067AC)" }}
      >
        <div className="absolute inset-0">
          {/* Decorative elements */}
          <div className="absolute top-10 left-10 w-16 h-16 bg-predelta-soft-pink/30 rounded-full animate-float"></div>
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
              <Badge className="mb-6 bg-predelta-soft-pink/80 text-predelta-logo-blue border-none font-nunito font-semibold">
                <Star className="w-4 h-4 mr-2" />
                Más de 30 años cuidando sonrisas
              </Badge>
              <h1 className="text-4xl lg:text-6xl font-quicksand font-bold text-white mb-4 leading-tight">
                Un lugar donde crecer con amor
              </h1>
              <p className="text-xl text-white/90 mb-8 max-w-2xl font-nunito leading-relaxed">
                En Presco, cada día es una nueva aventura de aprendizaje. Acompañamos a tu hijo en sus primeros pasos
                hacia un futuro brillante, lleno de descubrimientos y alegría.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Button
                  size="lg"
                  className="bg-predelta-logo-blue hover:bg-predelta-logo-blue/90 text-white font-nunito font-semibold rounded-full shadow-lg hover:shadow-xl transition-all"
                >
                  Agendar visita
                  <Heart className="ml-2 w-5 h-5" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white text-white hover:bg-white/10 bg-transparent rounded-full font-nunito font-semibold shadow-md hover:shadow-lg transition-all"
                >
                  Conocer metodología
                </Button>
              </div>
            </div>
            <div className="relative">
              <div className="relative bg-white/50 rounded-3xl p-8 shadow-2xl backdrop-blur-sm">
                <Image
                  src="/hero-children-playing.png"
                  alt="Niños felices jugando y aprendiendo"
                  width={600}
                  height={500}
                  className="rounded-2xl shadow-lg"
                />
                <div className="absolute -bottom-4 -right-4 bg-predelta-soft-pink p-4 rounded-2xl shadow-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-predelta-logo-blue rounded-full flex items-center justify-center">
                      <Smile className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="font-quicksand font-bold text-predelta-logo-blue">¡Felicidad!</p>
                      <p className="text-sm text-gray-600 font-nunito">Cada día</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pilares de Nuestro Proyecto Educativo */}
      <section className="py-32 bg-predelta-light-sky">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-quicksand font-bold text-predelta-logo-blue mb-4">
              Pilares de Nuestro Proyecto Educativo
            </h2>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto font-nunito">
              Cuatro pilares fundamentales sostienen nuestra propuesta educativa integral
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <Card className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg hover:-translate-y-2 bg-white/80 backdrop-blur-sm">
              <CardContent className="p-8">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 bg-predelta-pastel-blue/20 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Users className="w-8 h-8 text-predelta-logo-blue" />
                  </div>
                  <h3 className="text-2xl font-quicksand font-bold text-predelta-logo-blue">Preceptoría</h3>
                </div>
                <p className="text-gray-700 mb-4 font-nunito font-semibold">
                  Acompañamiento personalizado para el desarrollo integral de cada estudiante
                </p>
                <ul className="space-y-2 text-gray-600 font-nunito text-sm">
                  <li>• Seguimiento académico individualizado</li>
                  <li>• Orientación en la toma de decisiones</li>
                  <li>• Desarrollo de virtudes y valores</li>
                  <li>• Comunicación constante con padres</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg hover:-translate-y-2 bg-white/80 backdrop-blur-sm">
              <CardContent className="p-8">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 bg-predelta-soft-pink/30 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Heart className="w-8 h-8 text-predelta-logo-blue" />
                  </div>
                  <h3 className="text-2xl font-quicksand font-bold text-predelta-logo-blue">Labor Social SYT</h3>
                </div>
                <p className="text-gray-700 mb-4 font-nunito font-semibold">
                  Formación en servicio y compromiso social transformador
                </p>
                <ul className="space-y-2 text-gray-600 font-nunito text-sm">
                  <li>• Proyectos comunitarios regulares</li>
                  <li>• Desarrollo de conciencia social</li>
                  <li>• Trabajo con poblaciones vulnerables</li>
                  <li>• Liderazgo en iniciativas solidarias</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg hover:-translate-y-2 bg-white/80 backdrop-blur-sm">
              <CardContent className="p-8">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 bg-predelta-light-sky/40 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                    <BookOpen className="w-8 h-8 text-predelta-logo-blue" />
                  </div>
                  <h3 className="text-2xl font-quicksand font-bold text-predelta-logo-blue">Formación de Padres</h3>
                </div>
                <p className="text-gray-700 mb-4 font-nunito font-semibold">
                  Programa MEGs para fortalecer la unidad familiar
                </p>
                <ul className="space-y-2 text-gray-600 font-nunito text-sm">
                  <li>• Talleres de educación familiar</li>
                  <li>• Conferencias con expertos</li>
                  <li>• Grupos de reflexión entre padres</li>
                  <li>• Recursos para la educación en casa</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg hover:-translate-y-2 bg-white/80 backdrop-blur-sm">
              <CardContent className="p-8">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 bg-predelta-light-beige/50 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Star className="w-8 h-8 text-predelta-logo-blue" />
                  </div>
                  <h3 className="text-2xl font-quicksand font-bold text-predelta-logo-blue">Capellanía</h3>
                </div>
                <p className="text-gray-700 mb-4 font-nunito font-semibold">
                  Formación espiritual y en valores católicos
                </p>
                <ul className="space-y-2 text-gray-600 font-nunito text-sm">
                  <li>• Dirección espiritual personalizada</li>
                  <li>• Celebraciones litúrgicas</li>
                  <li>• Retiros y jornadas de reflexión</li>
                  <li>• Formación en doctrina católica</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Nosotros Section */}
      <section className="py-32 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-quicksand font-bold text-predelta-logo-blue mb-4">
              ¿Por qué elegir Presco?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto font-nunito">
              Somos más que una escuela, somos una familia que acompaña el crecimiento de tu hijo con amor y dedicación
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg hover:-translate-y-2 bg-gradient-to-br from-white to-predelta-light-beige/30">
              <CardContent className="p-8 text-center">
                <div className="w-20 h-20 bg-predelta-pastel-blue/20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                  <Heart className="w-10 h-10 text-predelta-logo-blue" />
                </div>
                <h3 className="text-2xl font-quicksand font-bold text-predelta-logo-blue mb-4">Ambiente Cálido</h3>
                <p className="text-gray-600 leading-relaxed font-nunito">
                  Un espacio seguro y acogedor donde cada niño se siente amado, valorado y motivado a explorar el mundo
                  que lo rodea.
                </p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg hover:-translate-y-2 bg-gradient-to-br from-white to-predelta-soft-pink/20">
              <CardContent className="p-8 text-center">
                <div className="w-20 h-20 bg-predelta-soft-pink/30 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                  <Palette className="w-10 h-10 text-predelta-logo-blue" />
                </div>
                <h3 className="text-2xl font-quicksand font-bold text-predelta-logo-blue mb-4">Creatividad</h3>
                <p className="text-gray-600 leading-relaxed font-nunito">
                  Desarrollamos la imaginación y creatividad a través del arte, la música y actividades que despiertan
                  la curiosidad natural.
                </p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg hover:-translate-y-2 bg-gradient-to-br from-white to-predelta-light-sky/30">
              <CardContent className="p-8 text-center">
                <div className="w-20 h-20 bg-predelta-light-sky/40 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                  <Users className="w-10 h-10 text-predelta-logo-blue" />
                </div>
                <h3 className="text-2xl font-quicksand font-bold text-predelta-logo-blue mb-4">Educación Bilingüe</h3>
                <p className="text-gray-600 leading-relaxed font-nunito">
                  Inmersión natural en inglés desde los primeros años, preparando ciudadanos globales con ventajas para
                  el futuro.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonios de Padres */}
      <section className="py-32 bg-predelta-soft-pink">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-quicksand font-bold text-predelta-logo-blue mb-4">
              Lo que dicen las familias
            </h2>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto font-nunito">
              Testimonios reales de padres que han confiado en nosotros
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300 relative">
              <CardContent className="p-8">
                <Quote className="w-8 h-8 text-predelta-pastel-blue mb-4" />
                <p className="text-gray-700 mb-6 font-nunito leading-relaxed italic">
                  "Mi hija llegaba cada día emocionada contándome todo lo que había aprendido. El ambiente es
                  increíblemente cálido y las maestras son excepcionales."
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-predelta-pastel-blue/20 rounded-full flex items-center justify-center">
                    <span className="font-quicksand font-bold text-predelta-logo-blue">M</span>
                  </div>
                  <div>
                    <p className="font-nunito font-semibold text-predelta-logo-blue">María González</p>
                    <p className="text-sm text-gray-600 font-nunito">Mamá de Sofía</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300 relative">
              <CardContent className="p-8">
                <Quote className="w-8 h-8 text-predelta-pastel-blue mb-4" />
                <p className="text-gray-700 mb-6 font-nunito leading-relaxed italic">
                  "La metodología SEAM Learning ha sido perfecta para nuestro hijo. Ha desarrollado confianza,
                  creatividad y amor por aprender."
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-predelta-light-sky/30 rounded-full flex items-center justify-center">
                    <span className="font-quicksand font-bold text-predelta-logo-blue">C</span>
                  </div>
                  <div>
                    <p className="font-nunito font-semibold text-predelta-logo-blue">Carlos Mendoza</p>
                    <p className="text-sm text-gray-600 font-nunito">Papá de Diego</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300 relative md:col-span-2 lg:col-span-1">
              <CardContent className="p-8">
                <Quote className="w-8 h-8 text-predelta-pastel-blue mb-4" />
                <p className="text-gray-700 mb-6 font-nunito leading-relaxed italic">
                  "Presco no solo educó a nuestra hija, la ayudó a crecer como persona. El enfoque bilingüe y los
                  valores que transmiten son excepcionales."
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-predelta-light-beige/50 rounded-full flex items-center justify-center">
                    <span className="font-quicksand font-bold text-predelta-logo-blue">A</span>
                  </div>
                  <div>
                    <p className="font-nunito font-semibold text-predelta-logo-blue">Ana Rodríguez</p>
                    <p className="text-sm text-gray-600 font-nunito">Mamá de Isabella</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Niveles Educativos */}
      <section className="py-32 bg-predelta-warm-gray">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-quicksand font-bold text-predelta-logo-blue mb-4">
              Niveles Educativos
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto font-nunito">
              Presco atiende desde Inicial I (1 año) hasta Primero de Básica, dividido en los siguientes niveles
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 mb-12">
            <Card className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg hover:-translate-y-2 bg-gradient-to-br from-white to-predelta-light-beige/30">
              <CardContent className="p-8">
                <div className="w-20 h-20 bg-predelta-pastel-blue/20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                  <span className="font-quicksand font-bold text-predelta-logo-blue text-2xl">1-2</span>
                </div>
                <h3 className="text-2xl font-quicksand font-bold text-predelta-logo-blue mb-4 text-center">
                  INICIAL I
                </h3>
                <p className="text-sm text-gray-500 text-center mb-4 font-nunito">(1-2 años)</p>
                <ul className="space-y-3 text-gray-600 font-nunito">
                  <li>• Enfoque en el desarrollo de habilidades básicas motoras y sociales</li>
                  <li>• Ambiente cálido y estimulante adaptado a sus necesidades</li>
                  <li>• Actividades lúdicas que favorecen el desarrollo integral</li>
                  <li>• Acompañamiento personalizado en un entorno seguro</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg hover:-translate-y-2 bg-gradient-to-br from-white to-predelta-soft-pink/20">
              <CardContent className="p-8">
                <div className="w-20 h-20 bg-predelta-soft-pink/30 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                  <span className="font-quicksand font-bold text-predelta-logo-blue text-2xl">3-4</span>
                </div>
                <h3 className="text-2xl font-quicksand font-bold text-predelta-logo-blue mb-4 text-center">
                  INICIAL II
                </h3>
                <p className="text-sm text-gray-500 text-center mb-4 font-nunito">(3-4 años)</p>
                <ul className="space-y-3 text-gray-600 font-nunito">
                  <li>• Fortalecimiento de la autonomía personal y social</li>
                  <li>• Introducción a actividades pre-académicas a través del juego</li>
                  <li>• Desarrollo del lenguaje oral y expresión creativa</li>
                  <li>• Estimulación de la curiosidad natural del niño</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg hover:-translate-y-2 bg-gradient-to-br from-white to-predelta-light-sky/30">
              <CardContent className="p-8">
                <div className="w-20 h-20 bg-predelta-light-sky/40 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                  <span className="font-quicksand font-bold text-predelta-logo-blue text-2xl">5-6</span>
                </div>
                <h3 className="text-2xl font-quicksand font-bold text-predelta-logo-blue mb-4 text-center">
                  PRIMERO DE BÁSICA
                </h3>
                <p className="text-sm text-gray-500 text-center mb-4 font-nunito">(5-6 años)</p>
                <ul className="space-y-3 text-gray-600 font-nunito">
                  <li>• Transición hacia el aprendizaje formal</li>
                  <li>• Introducción a la lectoescritura y conceptos matemáticos básicos</li>
                  <li>• Desarrollo de habilidades de pensamiento crítico</li>
                  <li>• Preparación para la educación primaria</li>
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* SEAM Learning */}
          <div className="bg-white/50 rounded-3xl p-8 shadow-lg backdrop-blur-sm">
            <div className="text-center mb-8">
              <h3 className="text-2xl lg:text-3xl font-quicksand font-bold text-predelta-logo-blue mb-4">
                SEAM LEARNING
              </h3>
              <p className="text-lg text-gray-600 font-nunito">(Sistema Educativo Integral)</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-predelta-pastel-blue/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Star className="w-8 h-8 text-predelta-logo-blue" />
                </div>
                <h4 className="font-quicksand font-bold text-predelta-logo-blue mb-2">Metodología Integral</h4>
                <p className="text-sm text-gray-600 font-nunito">Integra el aprendizaje en todas las etapas</p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-predelta-light-sky/30 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-predelta-logo-blue" />
                </div>
                <h4 className="font-quicksand font-bold text-predelta-logo-blue mb-2">Enfoque Bilingüe</h4>
                <p className="text-sm text-gray-600 font-nunito">Español-inglés desde temprana edad</p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-predelta-soft-pink/30 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Palette className="w-8 h-8 text-predelta-logo-blue" />
                </div>
                <h4 className="font-quicksand font-bold text-predelta-logo-blue mb-2">Competencias S.XXI</h4>
                <p className="text-sm text-gray-600 font-nunito">Desarrollo de habilidades del futuro</p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-predelta-light-beige/50 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="w-8 h-8 text-predelta-logo-blue" />
                </div>
                <h4 className="font-quicksand font-bold text-predelta-logo-blue mb-2">Valores Cristianos</h4>
                <p className="text-sm text-gray-600 font-nunito">Formación integral con valores</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-32 bg-predelta-pastel-blue">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="mb-8">
              <TreePine className="w-16 h-16 text-white mx-auto mb-6 animate-float" />
            </div>
            <h2 className="text-3xl lg:text-5xl font-quicksand font-bold text-white mb-6">
              ¿Listo para comenzar esta aventura?
            </h2>
            <p className="text-xl text-white/90 mb-12 leading-relaxed font-nunito max-w-2xl mx-auto">
              Únete a nuestra familia educativa y dale a tu hijo la oportunidad de crecer en un ambiente lleno de amor,
              creatividad y aprendizaje significativo.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-white text-predelta-logo-blue hover:bg-white/90 font-nunito font-semibold rounded-full shadow-lg hover:shadow-xl transition-all"
              >
                Solicitar información
                <Heart className="ml-2 w-5 h-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white/10 bg-transparent rounded-full font-nunito font-semibold"
              >
                Agendar visita
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
