"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  Heart,
  Users,
  BookOpen,
  Globe,
  TreePine,
  Star,
  Target,
  Brain,
  Baby,
  Leaf,
  UserCheck,
  Headphones,
  PenTool,
  Shield,
  Church,
  Recycle,
} from "lucide-react"
import Image from "next/image"

export default function ProyectosPage() {
  return (
    <div className="min-h-screen font-sans">
      {/* Hero Section */}
      <section
        className="py-24 relative overflow-hidden"
        style={{ background: "linear-gradient(to right, #B3CFE8, #0067AC)" }}
      >
        <div className="container mx-auto px-4 relative">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl lg:text-6xl font-bold text-white mb-8 leading-tight">Nuestros Proyectos</h1>
            <p className="text-xl lg:text-2xl text-white/90 leading-relaxed max-w-3xl mx-auto">
              Descubre cómo transformamos la educación a través de proyectos innovadores que forman ciudadanos íntegros
              del futuro
            </p>
          </div>
        </div>
      </section>

      {/* Introducción */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold text-[#0067AC] mb-6">Nuestro Enfoque Educativo</h2>
              <p className="text-lg text-gray-700 leading-relaxed mb-8">
                El proyecto educativo de nuestro Presco atiende a dos aspectos fundamentales: las investigaciones
                científicas de eficacia comprobada y el reconocimiento del papel de los padres como primeros educadores
                de sus hijos.
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-12 items-stretch mb-16">
              <div className="bg-gradient-to-r from-[#B3CFE8]/20 to-[#0067AC]/10 rounded-2xl p-8 min-h-full">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 bg-[#B3CFE8] rounded-2xl flex items-center justify-center">
                    <Brain className="w-8 h-8 text-[#0067AC]" />
                  </div>
                  <h3 className="text-2xl font-bold text-[#0067AC]">Desde el punto de vista científico</h3>
                </div>
                <p className="text-gray-700 leading-relaxed mb-6">
                  Los años de educación infantil coinciden con un acelerado desarrollo del cerebro, que establece
                  conexiones crecientes a partir de bases biológicas y la interacción con un entorno seguro, estable y
                  alentador.
                </p>
                <p className="text-gray-700 leading-relaxed mb-6">Por esto, nuestro modelo educativo:</p>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-[#0067AC] rounded-full mt-2"></div>
                    <p className="text-gray-700">
                      Reconoce y propicia las situaciones de aprendizaje correspondientes a la edad evolutiva.
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-[#0067AC] rounded-full mt-2"></div>
                    <p className="text-gray-700">
                      Se desarrolla en un ambiente estructurado y flexible que favorece la cooperación por encima de la
                      competencia.
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-[#0067AC] rounded-full mt-2"></div>
                    <p className="text-gray-700">
                      Cuenta con la guía de maestras que alientan la autonomía, la exploración, la comunicación y la
                      creatividad, destrezas que posibilitan el futuro desarrollo del pensamiento crítico.
                    </p>
                  </div>
                </div>
              </div>
              <div className="bg-gradient-to-r from-[#ED1C29]/10 to-[#B3CFE8]/20 rounded-2xl p-8 min-h-full flex flex-col">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 bg-[#B3CFE8] rounded-2xl flex items-center justify-center">
                    <Heart className="w-8 h-8 text-[#0067AC]" />
                  </div>
                  <h3 className="text-2xl font-bold text-[#0067AC]">Desde el punto de vista familiar</h3>
                </div>
                <p className="text-gray-700 leading-relaxed mb-6 flex-grow">
                  Entendemos que el hogar es el espacio privilegiado para la estructuración de vínculos seguros que
                  favorecen el desarrollo armónico de cada persona. Por ello, nuestro compromiso con las familias es
                  acompañar, alentar y guiar a través de una atención continua que respete al niño, a su familia y al
                  entorno educativo.
                </p>
                <div className="mt-auto">
                  <Image
                    src="/familias-actividades-colegio.png"
                    alt="Familias participando en actividades del colegio"
                    width={500}
                    height={300}
                    className="rounded-xl shadow-md w-full h-48 object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Proyecto Educativo */}
      <section className="py-20 bg-[#EAEAEA]/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold text-[#0067AC] mb-6">Proyecto Educativo</h2>
            </div>

            <div className="grid lg:grid-cols-2 gap-8 mb-12">
              <Card className="hover:shadow-lg transition-shadow border-0 shadow-md bg-white h-full">
                <CardContent className="p-8 flex flex-col h-full">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-16 h-16 bg-[#B3CFE8] rounded-2xl flex items-center justify-center">
                      <Target className="w-8 h-8 text-[#0067AC]" />
                    </div>
                    <h3 className="text-xl font-bold text-[#0067AC]">Aprendizaje Basado en Proyectos</h3>
                  </div>
                  <p className="text-gray-700 leading-relaxed flex-grow">
                    En Aprendizaje Basado en Proyectos, los niños son los principales protagonistas, los adultos somos
                    los facilitadores. Está centrado en sus intereses y estimula la curiosidad. Los niños aprenden
                    investigando, experimentando y buscando soluciones.
                  </p>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow border-0 shadow-md bg-white h-full">
                <CardContent className="p-8 flex flex-col h-full">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-16 h-16 bg-[#B3CFE8] rounded-2xl flex items-center justify-center">
                      <BookOpen className="w-8 h-8 text-[#0067AC]" />
                    </div>
                    <h3 className="text-xl font-bold text-[#0067AC]">Animación a la lectura</h3>
                  </div>
                  <p className="text-gray-700 leading-relaxed flex-grow">
                    La Animación a la lectura fomenta en nuestros niños el gusto por la lectura y desarrolla la
                    imaginación y la creatividad. Potencia habilidades lingüísticas y el pensamiento crítico.
                  </p>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow border-0 shadow-md bg-white h-full">
                <CardContent className="p-8 flex flex-col h-full">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-16 h-16 bg-[#B3CFE8] rounded-2xl flex items-center justify-center">
                      <Headphones className="w-8 h-8 text-[#0067AC]" />
                    </div>
                    <h3 className="text-xl font-bold text-[#0067AC]">Conciencia Fonológica</h3>
                  </div>
                  <p className="text-gray-700 leading-relaxed flex-grow">
                    La Conciencia Fonológica a través de actividades lúdicas estimula la habilidad de reconocer y
                    manipular los sonidos del habla, fundamental para la adquisición de la lectura y la escritura.
                  </p>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow border-0 shadow-md bg-white h-full">
                <CardContent className="p-8 flex flex-col h-full">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-16 h-16 bg-[#B3CFE8] rounded-2xl flex items-center justify-center">
                      <PenTool className="w-8 h-8 text-[#0067AC]" />
                    </div>
                    <h3 className="text-xl font-bold text-[#0067AC]">Destrezas motoras y pre-escritura</h3>
                  </div>
                  <p className="text-gray-700 leading-relaxed flex-grow">
                    Nuestros niños desarrollan destrezas motoras finas y gráficas a través de múltiples actividades
                    sensoriales que involucran variedad de recursos y facilitan la adquisición de la habilidad
                    pre-escritora.
                  </p>
                </CardContent>
              </Card>
            </div>

            <Card className="hover:shadow-lg transition-shadow border-0 shadow-md bg-white max-w-3xl mx-auto">
              <CardContent className="p-8">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 bg-[#B3CFE8] rounded-2xl flex items-center justify-center">
                    <Globe className="w-8 h-8 text-[#0067AC]" />
                  </div>
                  <h3 className="text-xl font-bold text-[#0067AC]">Desarrollo del bilingüismo</h3>
                </div>
                <p className="text-gray-700 leading-relaxed">
                  Desarrollo del bilingüismo: introducir inglés desde edades tempranas junto a la lengua materna,
                  fomentando memoria, concentración y pensamiento crítico. Los niños aprenden naturalmente a través de
                  experiencias diarias completamente en inglés.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Crecer Como Persona */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold text-[#0067AC] mb-6">Crecer Como Persona</h2>
            </div>

            <div className="grid lg:grid-cols-2 gap-8 mb-12">
              <Card className="hover:shadow-lg transition-shadow border-0 shadow-md bg-white h-full">
                <CardContent className="p-8 flex flex-col h-full">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-16 h-16 bg-[#B3CFE8] rounded-2xl flex items-center justify-center">
                      <Heart className="w-8 h-8 text-[#0067AC]" />
                    </div>
                    <h3 className="text-xl font-bold text-[#0067AC]">Currículo Socioemocional</h3>
                  </div>
                  <p className="text-gray-700 leading-relaxed mb-6 flex-grow">
                    Currículo Socioemocional: explorar herramientas y estrategias con los niños para regular emociones
                    propias y de sus compañeros. Aprender a alentar, reconocer errores, resolver conflictos y trabajar
                    en equipo.
                  </p>
                  <div className="mt-auto">
                    <Image
                      src="/socioemotional-learning-children.png"
                      alt="Niños desarrollando habilidades socioemocionales"
                      width={400}
                      height={250}
                      className="rounded-xl shadow-md w-full h-48 object-cover"
                    />
                  </div>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow border-0 shadow-md bg-white h-full">
                <CardContent className="p-8 flex flex-col h-full">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-16 h-16 bg-[#B3CFE8] rounded-2xl flex items-center justify-center">
                      <UserCheck className="w-8 h-8 text-[#0067AC]" />
                    </div>
                    <h3 className="text-xl font-bold text-[#0067AC]">DECE</h3>
                  </div>
                  <p className="text-gray-700 leading-relaxed mb-6 flex-grow">
                    DECE: brindar apoyo integral en aspectos emocionales, psicológicos, sociales y de aprendizaje,
                    trabajando junto a maestras y padres.
                  </p>
                  <div className="mt-auto">
                    <Image
                      src="/dece-team-with-children.png"
                      alt="Equipo DECE trabajando con niños"
                      width={400}
                      height={250}
                      className="rounded-xl shadow-md w-full h-48 object-cover"
                    />
                  </div>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow border-0 shadow-md bg-white h-full">
                <CardContent className="p-8 flex flex-col h-full">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-16 h-16 bg-[#B3CFE8] rounded-2xl flex items-center justify-center">
                      <Star className="w-8 h-8 text-[#0067AC]" />
                    </div>
                    <h3 className="text-xl font-bold text-[#0067AC]">Programa de Virtudes Pedacito de Cielo</h3>
                  </div>
                  <p className="text-gray-700 leading-relaxed mb-6 flex-grow">
                    Programa de Virtudes Pedacito de Cielo: crecimiento en virtudes mediante cuentos y obras
                    incidentales, en el Presco y en casa.
                  </p>
                  <div className="mt-auto">
                    <Image
                      src="/virtudes-ninos-cuentos.png"
                      alt="Niños aprendiendo virtudes a través de cuentos"
                      width={400}
                      height={250}
                      className="rounded-xl shadow-md w-full h-48 object-cover"
                    />
                  </div>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow border-0 shadow-md bg-white h-full">
                <CardContent className="p-8 flex flex-col h-full">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-16 h-16 bg-[#B3CFE8] rounded-2xl flex items-center justify-center">
                      <Church className="w-8 h-8 text-[#0067AC]" />
                    </div>
                    <h3 className="text-xl font-bold text-[#0067AC]">Clases de Religión</h3>
                  </div>
                  <p className="text-gray-700 leading-relaxed mb-6 flex-grow">
                    Clases de Religión: semanales, con actividades lúdicas y presencia diaria de Jesús en el Oratorio.
                  </p>
                  <div className="mt-auto">
                    <Image
                      src="/religion-class-oratory.png"
                      alt="Clases de religión en el oratorio"
                      width={400}
                      height={250}
                      className="rounded-xl shadow-md w-full h-48 object-cover"
                    />
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Presco Sostenible */}
      <section className="py-20 bg-[#EAEAEA]/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold text-[#0067AC] mb-6">Presco Sostenible</h2>
            </div>

            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <Card className="hover:shadow-lg transition-shadow border-0 shadow-md bg-white">
                <CardContent className="p-8">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-16 h-16 bg-[#B3CFE8] rounded-2xl flex items-center justify-center">
                      <TreePine className="w-8 h-8 text-[#0067AC]" />
                    </div>
                    <h3 className="text-xl font-bold text-[#0067AC]">Educación Ambiental</h3>
                  </div>
                  <p className="text-gray-700 leading-relaxed mb-6">
                    Incluir cuidado del medio ambiente como eje transversal: huerto escolar, reciclaje y reducción de
                    productos contaminantes.
                  </p>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <Leaf className="w-5 h-5 text-[#0067AC]" />
                      <span className="text-gray-700">Huerto escolar</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Recycle className="w-5 h-5 text-[#0067AC]" />
                      <span className="text-gray-700">Reciclaje</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Shield className="w-5 h-5 text-[#0067AC]" />
                      <span className="text-gray-700">Reducción de productos contaminantes</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <div className="relative">
                <Image
                  src="/school-garden-sustainability.png"
                  alt="Huerto escolar y sostenibilidad"
                  width={600}
                  height={400}
                  className="rounded-2xl shadow-lg w-full h-80 object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Familias */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold text-[#0067AC] mb-6">Familias</h2>
              <p className="text-lg text-gray-700 leading-relaxed">Acompañamiento a padres como primeros educadores.</p>
            </div>

            <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
              <div className="relative">
                <Image
                  src="/parents-manifesto-pdf.png"
                  alt="Manifiesto - Lo que el Presco necesita de los padres"
                  width={600}
                  height={750}
                  className="rounded-2xl shadow-lg w-full h-96 object-cover"
                />
              </div>
              <div className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <Card className="hover:shadow-lg transition-shadow border-0 shadow-md bg-white h-40">
                    <CardContent className="p-4 flex flex-col justify-center h-full">
                      <h4 className="font-bold text-[#0067AC] mb-2 text-base">Preceptorías</h4>
                      <p className="text-gray-600 text-sm leading-relaxed">Espacios de crianza, talleres y charlas.</p>
                    </CardContent>
                  </Card>

                  <Card className="hover:shadow-lg transition-shadow border-0 shadow-md bg-white h-40">
                    <CardContent className="p-4 flex flex-col justify-center h-full">
                      <h4 className="font-bold text-[#0067AC] mb-2 text-base">Espacios de Crianza</h4>
                      <p className="text-gray-600 text-sm leading-relaxed">Talleres y charlas formativas.</p>
                    </CardContent>
                  </Card>

                  <Card className="hover:shadow-lg transition-shadow border-0 shadow-md bg-white h-40">
                    <CardContent className="p-4 flex flex-col justify-center h-full">
                      <h4 className="font-bold text-[#0067AC] mb-2 text-base">Talleres y Charlas</h4>
                      <p className="text-gray-600 text-sm leading-relaxed">Formación espiritual.</p>
                    </CardContent>
                  </Card>

                  <Card className="hover:shadow-lg transition-shadow border-0 shadow-md bg-white h-40">
                    <CardContent className="p-4 flex flex-col justify-center h-full">
                      <h4 className="font-bold text-[#0067AC] mb-2 text-base">Formación Espiritual</h4>
                      <p className="text-gray-600 text-sm leading-relaxed">Crecimiento espiritual familiar.</p>
                    </CardContent>
                  </Card>

                  <Card className="hover:shadow-lg transition-shadow border-0 shadow-md bg-white h-40">
                    <CardContent className="p-4 flex flex-col justify-center h-full">
                      <h4 className="font-bold text-[#0067AC] mb-2 text-base">Participación Diaria</h4>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        Visitas al Presco y participación en proyectos.
                      </p>
                    </CardContent>
                  </Card>

                  <Card className="hover:shadow-lg transition-shadow border-0 shadow-md bg-white h-40">
                    <CardContent className="p-4 flex flex-col justify-center h-full">
                      <h4 className="font-bold text-[#0067AC] mb-2 text-base">Manifiesto</h4>
                      <p className="text-gray-600 text-sm leading-relaxed">Lo que el Presco necesita de los padres.</p>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>

            <Card className="hover:shadow-lg transition-shadow border-0 shadow-md bg-[#B3CFE8]/10 max-w-3xl mx-auto">
              <CardContent className="p-8">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 bg-[#B3CFE8] rounded-2xl flex items-center justify-center">
                    <Users className="w-8 h-8 text-[#0067AC]" />
                  </div>
                  <h3 className="text-xl font-bold text-[#0067AC]">MEGS – Madres Encargadas de Grupo</h3>
                </div>
                <p className="text-gray-700 leading-relaxed mb-6">
                  MEGS: Madres Encargadas de Grupo, canal de comunicación y apoyo para padres.
                </p>
                <div className="mt-6">
                  <Image
                    src="/mothers-megs-discussion.png"
                    alt="Reuniones de MEGS y familias"
                    width={500}
                    height={300}
                    className="rounded-xl shadow-md w-full h-48 object-cover"
                  />
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Niveles Educativos */}
      <section className="py-20 bg-[#EAEAEA]/30">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold text-[#0067AC] mb-6">Niveles Educativos</h2>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
              <Card className="hover:shadow-lg transition-shadow border-0 shadow-md bg-white h-full">
                <CardContent className="p-8 text-center flex flex-col h-full">
                  <div className="w-20 h-20 bg-[#B3CFE8] rounded-full flex items-center justify-center mx-auto mb-6">
                    <Baby className="w-10 h-10 text-[#0067AC]" />
                  </div>
                  <h3 className="text-2xl font-bold text-[#0067AC] mb-4">Inicial I</h3>
                  <p className="text-lg text-gray-600 mb-4">(1 y 2 años)</p>
                  <div className="bg-[#0067AC] text-white px-4 py-2 rounded-full font-semibold mb-6">08h30 a 12h10</div>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow border-0 shadow-md bg-white h-full">
                <CardContent className="p-8 text-center flex flex-col h-full">
                  <div className="w-20 h-20 bg-[#B3CFE8] rounded-full flex items-center justify-center mx-auto mb-6">
                    <Users className="w-10 h-10 text-[#0067AC]" />
                  </div>
                  <h3 className="text-2xl font-bold text-[#0067AC] mb-4">Inicial II</h3>
                  <p className="text-lg text-gray-600 mb-4">(3 y 4 años)</p>
                  <div className="bg-[#0067AC] text-white px-4 py-2 rounded-full font-semibold mb-6">08h10 a 12h50</div>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-shadow border-0 shadow-md bg-white h-full">
                <CardContent className="p-8 text-center flex flex-col h-full">
                  <div className="w-20 h-20 bg-[#B3CFE8] rounded-full flex items-center justify-center mx-auto mb-6">
                    <BookOpen className="w-10 h-10 text-[#0067AC]" />
                  </div>
                  <h3 className="text-2xl font-bold text-[#0067AC] mb-4">Primero de Básica</h3>
                  <p className="text-lg text-gray-600 mb-4">(5 y 6 años)</p>
                  <div className="bg-[#0067AC] text-white px-4 py-2 rounded-full font-semibold mb-6">08h10 a 13h00</div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[#B3CFE8]">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl lg:text-4xl font-bold text-[#0067AC] mb-6">
              ¿Listo para ser parte de nuestros proyectos?
            </h2>
            <p className="text-xl text-gray-700 leading-relaxed mb-8">
              Descubre cómo nuestros proyectos educativos pueden transformar el futuro de tu hijo
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button className="bg-[#0067AC] hover:bg-[#0067AC]/90 text-white font-semibold rounded-full px-8 py-3">
                <Heart className="w-5 h-5 mr-2" />
                Agendar Visita
              </Button>
              <Button
                variant="outline"
                className="border-[#0067AC] text-[#0067AC] hover:bg-[#0067AC]/10 bg-white rounded-full font-semibold px-8 py-3"
              >
                Solicitar Información
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
