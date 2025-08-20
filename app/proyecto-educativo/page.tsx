import {
  Users,
  Lightbulb,
  Brain,
  Heart,
  Baby,
  GraduationCap,
  Star,
  Leaf,
  Clock,
  Award,
  Shield,
  TreePine,
  Recycle,
  UserCheck,
  MessageCircle,
  Church,
} from "lucide-react"
import Image from "next/image"

export default function ProyectoEducativoPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20" style={{ background: "linear-gradient(to right, #B3CFE8, #0067AC)" }}>
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl lg:text-6xl font-bold text-white mb-6">Nuestro Proyecto</h1>
            <p className="text-xl text-white/90 leading-relaxed">
              El proyecto educativo de nuestro Presco atiende a dos aspectos fundamentales: las investigaciones
              científicas de eficacia comprobada y el reconocimiento del papel de los padres como primeros educadores de
              sus hijos.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold text-predelta-logo-blue mb-6">Proyecto Educativo</h2>
              <p className="text-lg text-gray-700 leading-relaxed">
                Desde el punto de vista científico, los años de educación infantil coinciden con un acelerado desarrollo
                del cerebro, que establece conexiones crecientes a partir de bases biológicas y la interacción con un
                entorno seguro, estable y alentador.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white rounded-2xl p-8 shadow-lg">
                <div className="w-16 h-16 bg-predelta-light-beige/30 rounded-full flex items-center justify-center mb-6">
                  <Brain className="w-8 h-8 text-predelta-logo-blue" />
                </div>
                <h3 className="text-xl font-bold text-predelta-logo-blue mb-4">Situaciones de Aprendizaje</h3>
                <p className="text-gray-600 leading-relaxed">
                  Reconoce y propicia las situaciones de aprendizaje correspondientes a la edad evolutiva.
                </p>
              </div>

              <div className="bg-white rounded-2xl p-8 shadow-lg">
                <div className="w-16 h-16 bg-predelta-light-beige/30 rounded-full flex items-center justify-center mb-6">
                  <Users className="w-8 h-8 text-predelta-logo-blue" />
                </div>
                <h3 className="text-xl font-bold text-predelta-logo-blue mb-4">Ambiente Estructurado</h3>
                <p className="text-gray-600 leading-relaxed">
                  Se desarrolla en un ambiente estructurado y flexible que favorece la cooperación por encima de la
                  competencia.
                </p>
              </div>

              <div className="bg-white rounded-2xl p-8 shadow-lg">
                <div className="w-16 h-16 bg-predelta-light-beige/30 rounded-full flex items-center justify-center mb-6">
                  <Lightbulb className="w-8 h-8 text-predelta-logo-blue" />
                </div>
                <h3 className="text-xl font-bold text-predelta-logo-blue mb-4">Guía Especializada</h3>
                <p className="text-gray-600 leading-relaxed">
                  Cuenta con la guía de maestras que alientan la autonomía, la exploración, la comunicación y la
                  creatividad.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-predelta-light-beige/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold text-predelta-logo-blue mb-6">Crecer Como Persona</h2>
              <p className="text-lg text-gray-700 leading-relaxed">
                En el Presco, buscamos que los niños tengan la oportunidad de desarrollarse en todos sus aspectos
                personales, y consideramos especialmente valiosa la educación de la afectividad, las relaciones
                interpersonales y la comprensión de la trascendencia.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white rounded-2xl p-8 shadow-lg">
                <div className="w-16 h-16 bg-predelta-light-beige/30 rounded-full flex items-center justify-center mb-6">
                  <Heart className="w-8 h-8 text-predelta-logo-blue" />
                </div>
                <h3 className="text-xl font-bold text-predelta-logo-blue mb-4">Currículo Socio emocional</h3>
                <p className="text-gray-600 leading-relaxed">
                  Basado en los principios de firmeza y amabilidad de la crianza respetuosa.
                </p>
              </div>

              <div className="bg-white rounded-2xl p-8 shadow-lg">
                <div className="w-16 h-16 bg-predelta-light-beige/30 rounded-full flex items-center justify-center mb-6">
                  <Shield className="w-8 h-8 text-predelta-logo-blue" />
                </div>
                <h3 className="text-xl font-bold text-predelta-logo-blue mb-4">DECE</h3>
                <p className="text-gray-600 leading-relaxed">
                  Departamento de Consejería Estudiantil que brinda apoyo integral a todos los niños.
                </p>
              </div>

              <div className="bg-white rounded-2xl p-8 shadow-lg">
                <div className="w-16 h-16 bg-predelta-light-beige/30 rounded-full flex items-center justify-center mb-6">
                  <Star className="w-8 h-8 text-predelta-logo-blue" />
                </div>
                <h3 className="text-xl font-bold text-predelta-logo-blue mb-4">Programa de Virtudes</h3>
                <p className="text-gray-600 leading-relaxed">
                  Pedacito de Cielo propone el crecimiento en virtudes a través de cuentos.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Presco Sostenible */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold text-predelta-logo-blue mb-6">Presco Sostenible</h2>
              <p className="text-lg text-gray-700 leading-relaxed">
                En el Presco, incluimos el cuidado del medio ambiente como un eje transversal que ayuda a concientizar a
                los niños y sus familias sobre la importancia de preservar nuestro entorno.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white rounded-2xl p-8 shadow-lg border border-green-100">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-6">
                  <TreePine className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-xl font-bold text-predelta-logo-blue mb-4">Huerto Escolar</h3>
                <p className="text-gray-600 leading-relaxed">
                  Experiencia práctica del huerto escolar para conectar con la naturaleza
                </p>
              </div>

              <div className="bg-white rounded-2xl p-8 shadow-lg border border-green-100">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-6">
                  <Recycle className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-xl font-bold text-predelta-logo-blue mb-4">Reciclaje</h3>
                <p className="text-gray-600 leading-relaxed">Reciclaje de elementos de la vida cotidiana</p>
              </div>

              <div className="bg-white rounded-2xl p-8 shadow-lg border border-green-100">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-6">
                  <Leaf className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-xl font-bold text-predelta-logo-blue mb-4">Reducción de Contaminantes</h3>
                <p className="text-gray-600 leading-relaxed">Reducción de productos contaminantes en el día a día</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-predelta-light-beige/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold text-predelta-logo-blue mb-6">Familias</h2>
              <p className="text-lg text-gray-700 leading-relaxed">
                En el Presco, creemos que los padres son los primeros y más eficaces educadores de sus hijos, guiándolos
                a convertirse en la mejor versión de sí mismos.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white rounded-2xl p-8 shadow-lg">
                <div className="w-16 h-16 bg-predelta-light-beige/30 rounded-full flex items-center justify-center mb-6">
                  <UserCheck className="w-8 h-8 text-predelta-logo-blue" />
                </div>
                <h3 className="text-xl font-bold text-predelta-logo-blue mb-4">Preceptorías</h3>
                <p className="text-gray-600 leading-relaxed">
                  Entrevistas individuales para analizar el desarrollo de cada hijo.
                </p>
              </div>

              <div className="bg-white rounded-2xl p-8 shadow-lg">
                <div className="w-16 h-16 bg-predelta-light-beige/30 rounded-full flex items-center justify-center mb-6">
                  <MessageCircle className="w-8 h-8 text-predelta-logo-blue" />
                </div>
                <h3 className="text-xl font-bold text-predelta-logo-blue mb-4">Espacios de Crianza</h3>
                <p className="text-gray-600 leading-relaxed">
                  Reuniones con padres del salón para abordar temas grupales.
                </p>
              </div>

              <div className="bg-white rounded-2xl p-8 shadow-lg">
                <div className="w-16 h-16 bg-predelta-light-beige/30 rounded-full flex items-center justify-center mb-6">
                  <Award className="w-8 h-8 text-predelta-logo-blue" />
                </div>
                <h3 className="text-xl font-bold text-predelta-logo-blue mb-4">Talleres y Charlas</h3>
                <p className="text-gray-600 leading-relaxed">
                  Talleres con expertos sobre crianza y problemáticas familiares.
                </p>
              </div>

              <div className="bg-white rounded-2xl p-8 shadow-lg">
                <div className="w-16 h-16 bg-predelta-light-beige/30 rounded-full flex items-center justify-center mb-6">
                  <Church className="w-8 h-8 text-predelta-logo-blue" />
                </div>
                <h3 className="text-xl font-bold text-predelta-logo-blue mb-4">Formación Espiritual</h3>
                <p className="text-gray-600 leading-relaxed">
                  Charlas, retiros y atención sacerdotal para quienes lo deseen.
                </p>
              </div>

              <div className="bg-white rounded-2xl p-8 shadow-lg">
                <div className="w-16 h-16 bg-predelta-light-beige/30 rounded-full flex items-center justify-center mb-6">
                  <Heart className="w-8 h-8 text-predelta-logo-blue" />
                </div>
                <h3 className="text-xl font-bold text-predelta-logo-blue mb-4">Participación Diaria</h3>
                <p className="text-gray-600 leading-relaxed">
                  Oportunidad de visitar el Presco y acompañar a sus hijos.
                </p>
              </div>

              <div className="bg-white rounded-2xl p-8 shadow-lg">
                <div className="w-16 h-16 bg-predelta-light-beige/30 rounded-full flex items-center justify-center mb-6">
                  <Users className="w-8 h-8 text-predelta-logo-blue" />
                </div>
                <h3 className="text-xl font-bold text-predelta-logo-blue mb-4">MEGS</h3>
                <p className="text-gray-600 leading-relaxed">
                  Madres Encargadas de Grupo para facilitar la comunicación.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold text-predelta-logo-blue mb-6">Niveles Educativos</h2>
            </div>

            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              <div className="bg-white rounded-2xl p-8 shadow-lg text-center">
                <div className="w-20 h-20 bg-predelta-light-beige/30 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Baby className="w-10 h-10 text-predelta-logo-blue" />
                </div>
                <h3 className="text-xl font-bold text-predelta-logo-blue mb-4">Inicial I</h3>
                <p className="text-gray-600 mb-4">(1 y 2 años)</p>
                <div className="flex items-center justify-center gap-2 text-predelta-logo-blue mb-6">
                  <Clock className="w-5 h-5" />
                  <span className="font-semibold">08h30 a 12h10</span>
                </div>
                <div className="relative">
                  <Image
                    src="/child-drawing-blackboard.png"
                    alt="Inicial I - Niños de 1 y 2 años"
                    width={300}
                    height={200}
                    className="rounded-xl shadow-md"
                  />
                </div>
              </div>

              <div className="bg-white rounded-2xl p-8 shadow-lg text-center">
                <div className="w-20 h-20 bg-predelta-soft-pink/20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Star className="w-10 h-10 text-predelta-logo-blue" />
                </div>
                <h3 className="text-xl font-bold text-predelta-logo-blue mb-4">Inicial II</h3>
                <p className="text-gray-600 mb-4">(3 y 4 años)</p>
                <div className="flex items-center justify-center gap-2 text-predelta-logo-blue mb-6">
                  <Clock className="w-5 h-5" />
                  <span className="font-semibold">08h10 a 12h50</span>
                </div>
                <div className="relative">
                  <Image
                    src="/children-building-blocks.png"
                    alt="Inicial II - Niños de 3 y 4 años"
                    width={300}
                    height={200}
                    className="rounded-xl shadow-md"
                  />
                </div>
              </div>

              <div className="bg-white rounded-2xl p-8 shadow-lg text-center">
                <div className="w-20 h-20 bg-predelta-logo-blue/20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <GraduationCap className="w-10 h-10 text-predelta-logo-blue" />
                </div>
                <h3 className="text-xl font-bold text-predelta-logo-blue mb-4">Primero de Básica</h3>
                <p className="text-gray-600 mb-4">(5 y 6 años)</p>
                <div className="flex items-center justify-center gap-2 text-predelta-logo-blue mb-6">
                  <Clock className="w-5 h-5" />
                  <span className="font-semibold">08h10 a 13h00</span>
                </div>
                <div className="relative">
                  <Image
                    src="/children-group-uniforms.png"
                    alt="Primero de Básica - Niños de 5 y 6 años"
                    width={300}
                    height={200}
                    className="rounded-xl shadow-md"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
