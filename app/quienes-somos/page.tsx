import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Award, Users, Heart, Globe, BookOpen, Target, Star, User } from "lucide-react"
import Image from "next/image"

export default function QuienesSomosPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20" style={{ background: "linear-gradient(to right, #B3CFE8, #0067AC)" }}>
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-6 bg-white/20 text-white border-white/30 font-nunito font-semibold">
              SIEMPRE FAMILIA
            </Badge>
            <h1 className="text-4xl lg:text-6xl font-quicksand font-bold text-white mb-6">¿Quiénes Somos?</h1>
            <p className="text-xl text-white/90 leading-relaxed font-nunito">
              Predelta, educación integral desde la primera infancia
            </p>
          </div>
        </div>
      </section>

      {/* Propósito y Valores */}
      <section className="py-20 bg-[#EAEAEA]/30">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">Propósito y Valores</h2>
              <div className="space-y-6 text-gray-600 leading-relaxed">
                <p>
                  El Predelta es un centro de educación infantil que atiende a niños en edad preescolar en los niveles
                  de Inicial I (1 y 2 años), Inicial II (3 y 4 años) y Primero de Básica. Junto a los colegios Delta y
                  Torremar, integrados bajo el lema SIEMPRE FAMILIA, formamos parte de una fundación sin fines de lucro.
                </p>
                <p>
                  Desde su fundación, el Predelta se alinea con el ideal de educar en libertad dentro de una visión
                  cristiana, humanista e integradora, que reconoce a cada persona como única y capaz de ser un agente de
                  cambio positivo para el mundo.
                </p>
                <p>
                  Nuestro objetivo es ser un espacio que promueva{" "}
                  <strong className="text-[#0067AC]">APRENDIZAJES QUE HUMANICEN EL MUNDO</strong>, haciendo énfasis en
                  los valores de: Alegría, Solidaridad, Compromiso, Respeto y Valentía.
                </p>
                <p>
                  Estos valores fomentan una forma positiva de actuar en el mundo, incluyendo generosidad, amabilidad,
                  fortaleza y orden.
                </p>
              </div>
            </div>

            <div className="relative">
              <Image
                src="/children-sensory-activity.png"
                alt="Propósito y Valores del Predelta"
                width={600}
                height={500}
                className="rounded-2xl shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Historia</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Más de 30 años de compromiso con la educación integral
            </p>
          </div>

          <div className="max-w-4xl mx-auto mb-12">
            <div className="space-y-6 text-gray-600 leading-relaxed text-center">
              <p>
                El Predelta DeltaTorremar surge como parte de una iniciativa de un grupo de padres que en 1991 decidió
                promover una institución educativa alineada con la educación en libertad, dentro de una visión
                cristiana, humanista e integradora.
              </p>
              <p>
                Este grupo se constituyó como Fundación sin fines de lucro y encomendó la formación espiritual a la
                Prelatura del Opus Dei.
              </p>
              <p>
                En 1995, el Preescolar abrió su sede para brindar educación desde Inicial I hasta Primero de Básica,
                para los alumnos de U.E.B. Delta y U.E.B. Torremar.
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            <Card className="group hover:shadow-xl transition-all duration-300 bg-white border-0 shadow-lg">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-[#0067AC] rounded-full flex items-center justify-center mx-auto mb-4">
                  <Star className="w-8 h-8 text-white" />
                </div>
                <div className="text-2xl font-bold text-[#0067AC] mb-2">1991</div>
                <h3 className="font-semibold text-gray-900 mb-2">Fundación del Colegio Delta</h3>
                <p className="text-gray-600 text-sm">
                  Inauguración de preparatoria para niñas como inicio del proyecto educativo.
                </p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-xl transition-all duration-300 bg-white border-0 shadow-lg">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-[#0067AC] rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-white" />
                </div>
                <div className="text-2xl font-bold text-[#0067AC] mb-2">1993</div>
                <h3 className="font-semibold text-gray-900 mb-2">Educación Mixta</h3>
                <p className="text-gray-600 text-sm">
                  Admisión de varones en kinder y preparatoria, expandiendo la propuesta educativa.
                </p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-xl transition-all duration-300 bg-white border-0 shadow-lg">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-[#0067AC] rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="w-8 h-8 text-white" />
                </div>
                <div className="text-2xl font-bold text-[#0067AC] mb-2">1994</div>
                <h3 className="font-semibold text-gray-900 mb-2">Fundación del Colegio Torremar</h3>
                <p className="text-gray-600 text-sm">
                  Expansión del proyecto educativo con la creación del segundo colegio.
                </p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-xl transition-all duration-300 bg-white border-0 shadow-lg">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-[#0067AC] rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="w-8 h-8 text-white" />
                </div>
                <div className="text-2xl font-bold text-[#0067AC] mb-2">1995</div>
                <h3 className="font-semibold text-gray-900 mb-2">Apertura del Preescolar</h3>
                <p className="text-gray-600 text-sm">
                  Inauguración del Preescolar Delta-Torremar en sede propia para educación inicial mixta.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Consejo de Dirección */}
      <section className="py-20 bg-[#EAEAEA]/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Consejo de Dirección</h2>
              <p className="text-xl text-gray-600">
                La dirección del Predelta está a cargo de un Consejo de Dirección que trabaja coordinadamente con Delta
                y Torremar.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
              <Card className="group hover:shadow-xl transition-all duration-300">
                <CardContent className="p-6 text-center">
                  <div className="w-20 h-20 bg-[#B3CFE8] rounded-full flex items-center justify-center mx-auto mb-4">
                    <User className="w-10 h-10 text-[#0067AC]" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">Maria Gabriella Ottati</h3>
                  <p className="text-[#0067AC] font-semibold">Directora</p>
                </CardContent>
              </Card>

              <Card className="group hover:shadow-xl transition-all duration-300">
                <CardContent className="p-6 text-center">
                  <div className="w-20 h-20 bg-[#B3CFE8] rounded-full flex items-center justify-center mx-auto mb-4">
                    <User className="w-10 h-10 text-[#0067AC]" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">Lissete Faggioni</h3>
                  <p className="text-[#0067AC] font-semibold">Directora Financiera</p>
                </CardContent>
              </Card>

              <Card className="group hover:shadow-xl transition-all duration-300">
                <CardContent className="p-6 text-center">
                  <div className="w-20 h-20 bg-[#B3CFE8] rounded-full flex items-center justify-center mx-auto mb-4">
                    <User className="w-10 h-10 text-[#0067AC]" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">Gisella Paulson</h3>
                  <p className="text-[#0067AC] font-semibold">Directora de Familia</p>
                </CardContent>
              </Card>

              <Card className="group hover:shadow-xl transition-all duration-300">
                <CardContent className="p-6 text-center">
                  <div className="w-20 h-20 bg-[#B3CFE8] rounded-full flex items-center justify-center mx-auto mb-4">
                    <User className="w-10 h-10 text-[#0067AC]" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">Maria del Rocío Pino</h3>
                  <p className="text-[#0067AC] font-semibold">Directora de Formación</p>
                </CardContent>
              </Card>

              <Card className="group hover:shadow-xl transition-all duration-300">
                <CardContent className="p-6 text-center">
                  <div className="w-20 h-20 bg-[#B3CFE8] rounded-full flex items-center justify-center mx-auto mb-4">
                    <User className="w-10 h-10 text-[#0067AC]" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">Ivonne Vélez</h3>
                  <p className="text-[#0067AC] font-semibold">Directora Académica</p>
                </CardContent>
              </Card>

        
            </div>

            <div className="text-center">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Nuestras Maestras</h3>
              <p className="text-gray-600 leading-relaxed max-w-3xl mx-auto">
                Las maestras de Predelta son facilitadoras de oportunidades para la adquisición de destrezas y
                habilidades para la vida, en un ambiente seguro y sereno. Poseen sólida formación pedagógica y
                capacitación constante a nivel profesional, humano y espiritual.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ¿Por qué elegirnos? */}
      <section className="py-20 bg-[#B3CFE8]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">¿Por qué elegirnos?</h2>
            <p className="text-xl text-white/90 max-w-3xl mx-auto">
              7 razones que nos hacen únicos en la educación inicial
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <Card className="group hover:shadow-xl transition-all duration-300">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-[#B3CFE8] rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="w-8 h-8 text-[#0067AC]" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-3 text-center">Valoramos a cada niño y su familia</h3>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-xl transition-all duration-300">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-[#EAEAEA] rounded-full flex items-center justify-center mx-auto mb-4">
                  <BookOpen className="w-8 h-8 text-[#0067AC]" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-3 text-center">Educamos con ciencia y experiencia</h3>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-xl transition-all duration-300">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-[#B3CFE8] rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-[#0067AC]" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-3 text-center">
                  Estructura firme y amable para crecer con serenidad
                </h3>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-xl transition-all duration-300">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-[#EAEAEA] rounded-full flex items-center justify-center mx-auto mb-4">
                  <Star className="w-8 h-8 text-[#0067AC]" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-3 text-center">
                  Amamos el arte: libros, música, plástica
                </h3>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-xl transition-all duration-300">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-[#B3CFE8] rounded-full flex items-center justify-center mx-auto mb-4">
                  <Target className="w-8 h-8 text-[#0067AC]" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-3 text-center">
                  Desarrollamos autonomía con herramientas prácticas
                </h3>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-xl transition-all duration-300">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-[#EAEAEA] rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="w-8 h-8 text-[#0067AC]" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-3 text-center">Nos capacitamos constantemente</h3>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-xl transition-all duration-300 md:col-span-2 lg:col-span-3 max-w-md mx-auto">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-[#B3CFE8] rounded-full flex items-center justify-center mx-auto mb-4">
                  <Globe className="w-8 h-8 text-[#0067AC]" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-3 text-center">
                  Sembramos el amor a Dios y la Virgen desde pequeños
                </h3>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  )
}
