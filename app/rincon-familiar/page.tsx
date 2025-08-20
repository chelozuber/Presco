"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Heart,
  Users,
  Shield,
  Download,
  Lock,
  Eye,
  FileText,
  ShoppingBag,
  Shirt,
  BookOpen,
  Star,
  Camera,
  Key,
} from "lucide-react"
import { useState } from "react"
import Image from "next/image"

export default function RinconFamiliarPage() {
  const [galleryAccess, setGalleryAccess] = useState(false)
  const [accessCode, setAccessCode] = useState("")

  const handleGalleryAccess = () => {
    // Simple access control - in production, this would be more secure
    if (accessCode === "presco2024") {
      setGalleryAccess(true)
    } else {
      alert("Código incorrecto. Por favor, contacta con la administración.")
    }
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
              Espacio para familias
            </Badge>
            <h1 className="text-4xl lg:text-6xl font-quicksand font-bold text-white mb-6 leading-tight">
              Rincón Familiar
            </h1>
            <p className="text-xl text-white/90 leading-relaxed font-nunito max-w-3xl mx-auto">
              Un espacio dedicado a nuestras familias con recursos importantes, galería privada y toda la información
              que necesitas para acompañar el crecimiento de tu pequeño.
            </p>
          </div>
        </div>
      </section>

      {/* Tabs Navigation */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <Tabs defaultValue="galeria" className="max-w-6xl mx-auto">
            <TabsList className="grid w-full grid-cols-4 mb-12 bg-[#EAEAEA]/50">
              <TabsTrigger
                value="galeria"
                className="font-nunito font-semibold data-[state=active]:bg-[#0067AC] data-[state=active]:text-white"
              >
                <Camera className="w-4 h-4 mr-2" />
                Galería Privada
              </TabsTrigger>
              <TabsTrigger
                value="protocolo"
                className="font-nunito font-semibold data-[state=active]:bg-[#0067AC] data-[state=active]:text-white"
              >
                <Shield className="w-4 h-4 mr-2" />
                Protocolo
              </TabsTrigger>
              <TabsTrigger
                value="uniforme"
                className="font-nunito font-semibold data-[state=active]:bg-[#0067AC] data-[state=active]:text-white"
              >
                <Shirt className="w-4 h-4 mr-2" />
                Uniforme
              </TabsTrigger>
              <TabsTrigger
                value="utiles"
                className="font-nunito font-semibold data-[state=active]:bg-[#0067AC] data-[state=active]:text-white"
              >
                <ShoppingBag className="w-4 h-4 mr-2" />
                Útiles
              </TabsTrigger>
            </TabsList>

            {/* Galería Privada */}
            <TabsContent value="galeria">
              <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-xl">
                <CardHeader className="bg-[#B3CFE8]/30 text-center">
                  <CardTitle className="font-quicksand text-[#0067AC] flex items-center justify-center gap-3">
                    <Lock className="w-6 h-6" />
                    Galería Privada de Familias
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-8">
                  {!galleryAccess ? (
                    <div className="text-center max-w-md mx-auto">
                      <div className="w-20 h-20 bg-[#B3CFE8]/30 rounded-full flex items-center justify-center mx-auto mb-6">
                        <Key className="w-10 h-10 text-[#0067AC]" />
                      </div>
                      <h3 className="text-2xl font-quicksand font-bold text-[#0067AC] mb-4">Acceso Restringido</h3>
                      <p className="text-gray-600 font-nunito mb-6">
                        Esta galería es exclusiva para familias de Predelta. Ingresa el código de acceso que recibiste
                        por email o solicítalo en recepción.
                      </p>
                      <div className="space-y-4">
                        <Input
                          type="password"
                          placeholder="Código de acceso"
                          value={accessCode}
                          onChange={(e) => setAccessCode(e.target.value)}
                          className="bg-white/50 border-[#B3CFE8]/50 text-[#0067AC] font-nunito"
                        />
                        <Button
                          onClick={handleGalleryAccess}
                          className="w-full bg-[#0067AC] hover:bg-[#0067AC]/90 text-white font-nunito font-semibold rounded-full"
                        >
                          <Eye className="mr-2 w-4 h-4" />
                          Acceder a la Galería
                        </Button>
                      </div>
                      <p className="text-sm text-gray-500 font-nunito mt-4">
                        ¿No tienes el código? Contacta con la administración: (04) 123-4567
                      </p>
                    </div>
                  ) : (
                    <div>
                      <div className="text-center mb-8">
                        <h3 className="text-2xl font-quicksand font-bold text-[#0067AC] mb-4">
                          Bienvenido a nuestra Galería
                        </h3>
                        <p className="text-gray-600 font-nunito">
                          Aquí encontrarás las fotos más recientes de las actividades de tu pequeño
                        </p>
                      </div>

                      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {[1, 2, 3, 4, 5, 6].map((item) => (
                          <Card key={item} className="group hover:shadow-lg transition-shadow">
                            <CardContent className="p-4">
                              <div className="aspect-square bg-[#B3CFE8]/20 rounded-lg mb-3 flex items-center justify-center">
                                <Camera className="w-12 h-12 text-[#B3CFE8]" />
                              </div>
                              <h4 className="font-quicksand font-bold text-[#0067AC] mb-2">Actividad {item}</h4>
                              <p className="text-sm text-gray-600 font-nunito">
                                Fotos de las actividades del {new Date().toLocaleDateString()}
                              </p>
                            </CardContent>
                          </Card>
                        ))}
                      </div>

                      <div className="text-center mt-8">
                        <p className="text-sm text-gray-500 font-nunito">
                          Las fotos se actualizan semanalmente. Última actualización: {new Date().toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            {/* Protocolo de Prevención */}
            <TabsContent value="protocolo">
              <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-xl">
                <CardHeader className="bg-green-100 text-center">
                  <CardTitle className="font-quicksand text-[#0067AC] flex items-center justify-center gap-3">
                    <Shield className="w-6 h-6" />
                    Protocolo de Prevención del Abuso
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-8">
                  <div className="max-w-4xl mx-auto">
                    <div className="text-center mb-8">
                      <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                        <Shield className="w-10 h-10 text-green-600" />
                      </div>
                      <h3 className="text-2xl font-quicksand font-bold text-[#0067AC] mb-4">
                        Compromiso con la Seguridad Infantil
                      </h3>
                      <p className="text-lg text-gray-600 font-nunito leading-relaxed">
                        En Predelta, la seguridad y bienestar de nuestros estudiantes es nuestra máxima prioridad.
                        Contamos con protocolos estrictos de prevención y actuación.
                      </p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8 mb-8">
                      <Card className="bg-blue-50 border-0">
                        <CardContent className="p-6">
                          <h4 className="font-quicksand font-bold text-[#0067AC] mb-4">Medidas Preventivas</h4>
                          <ul className="space-y-2 text-gray-600 font-nunito">
                            <li>• Selección rigurosa del personal</li>
                            <li>• Capacitación continua en protección infantil</li>
                            <li>• Supervisión constante de actividades</li>
                            <li>• Espacios físicos seguros y transparentes</li>
                            <li>• Comunicación abierta con las familias</li>
                          </ul>
                        </CardContent>
                      </Card>

                      <Card className="bg-pink-50 border-0">
                        <CardContent className="p-6">
                          <h4 className="font-quicksand font-bold text-[#0067AC] mb-4">Señales de Alerta</h4>
                          <ul className="space-y-2 text-gray-600 font-nunito">
                            <li>• Cambios súbitos de comportamiento</li>
                            <li>• Miedo o rechazo a ciertas personas</li>
                            <li>• Regresión en habilidades adquiridas</li>
                            <li>• Conocimiento inapropiado para la edad</li>
                            <li>• Lesiones inexplicables</li>
                          </ul>
                        </CardContent>
                      </Card>
                    </div>

                    <div className="bg-[#EAEAEA]/50 rounded-2xl p-8 text-center">
                      <h4 className="font-quicksand font-bold text-[#0067AC] mb-4">Protocolo Completo de Prevención</h4>
                      <p className="text-gray-600 font-nunito mb-6">
                        Descarga nuestro protocolo completo de prevención del abuso infantil, que incluye procedimientos
                        detallados, contactos de emergencia y recursos para familias.
                      </p>
                      <Button className="bg-[#0067AC] hover:bg-[#0067AC]/90 text-white font-nunito font-semibold rounded-full">
                        <Download className="mr-2 w-4 h-4" />
                        Descargar Protocolo PDF
                      </Button>
                    </div>

                    <div className="mt-8 text-center">
                      <p className="text-sm text-gray-500 font-nunito">
                        Si tienes alguna preocupación, no dudes en contactarnos inmediatamente al (04) 123-4567 o
                        direccion@predelta.edu.ec
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Uso del Uniforme */}
            <TabsContent value="uniforme">
              <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-xl">
                <CardHeader className="bg-orange-100 text-center">
                  <CardTitle className="font-quicksand text-[#0067AC] flex items-center justify-center gap-3">
                    <Shirt className="w-6 h-6" />
                    Uso del Uniforme Escolar
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-8">
                  <div className="max-w-4xl mx-auto">
                    <div className="grid lg:grid-cols-2 gap-12 items-center mb-12">
                      <div>
                        <h3 className="text-2xl font-quicksand font-bold text-[#0067AC] mb-6">
                          Uniforme Oficial Predelta
                        </h3>
                        <p className="text-lg text-gray-600 font-nunito mb-6 leading-relaxed">
                          Nuestro uniforme representa los valores de nuestra institución y crea un sentido de
                          pertenencia en nuestros estudiantes.
                        </p>

                        <div className="space-y-4">
                          <Card className="bg-blue-50 border-0">
                            <CardContent className="p-4">
                              <h4 className="font-quicksand font-bold text-blue-700 mb-2">Uniforme Diario</h4>
                              <ul className="text-sm text-gray-600 font-nunito space-y-1">
                                <li>• Polo azul claro con logo institucional</li>
                                <li>• Pantalón o falda azul marino</li>
                                <li>• Zapatos negros cerrados</li>
                                <li>• Medias blancas o azul marino</li>
                              </ul>
                            </CardContent>
                          </Card>

                          <Card className="bg-green-50 border-0">
                            <CardContent className="p-4">
                              <h4 className="font-quicksand font-bold text-green-700 mb-2">
                                Uniforme de Educación Física
                              </h4>
                              <ul className="text-sm text-gray-600 font-nunito space-y-1">
                                <li>• Camiseta blanca con logo</li>
                                <li>• Short o pantalón deportivo azul</li>
                                <li>• Zapatos deportivos blancos</li>
                                <li>• Medias deportivas blancas</li>
                              </ul>
                            </CardContent>
                          </Card>
                        </div>
                      </div>

                      <div className="relative">
                        <div className="bg-[#B3CFE8]/10 rounded-3xl p-8 shadow-xl">
                          <Image
                            src="/diverse-schoolchildren.png"
                            alt="Uniforme escolar Predelta"
                            width={400}
                            height={500}
                            className="rounded-2xl shadow-lg mx-auto"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="grid md:grid-cols-3 gap-6 mb-8">
                      <Card className="bg-yellow-50 border-0 text-center">
                        <CardContent className="p-6">
                          <Star className="w-12 h-12 text-yellow-600 mx-auto mb-4" />
                          <h4 className="font-quicksand font-bold text-[#0067AC] mb-2">Calidad</h4>
                          <p className="text-sm text-gray-600 font-nunito">
                            Materiales de alta calidad, cómodos y duraderos para el uso diario.
                          </p>
                        </CardContent>
                      </Card>

                      <Card className="bg-purple-50 border-0 text-center">
                        <CardContent className="p-6">
                          <Heart className="w-12 h-12 text-purple-600 mx-auto mb-4" />
                          <h4 className="font-quicksand font-bold text-[#0067AC] mb-2">Comodidad</h4>
                          <p className="text-sm text-gray-600 font-nunito">
                            Diseñado especialmente para la comodidad y libertad de movimiento de los niños.
                          </p>
                        </CardContent>
                      </Card>

                      <Card className="bg-teal-50 border-0 text-center">
                        <CardContent className="p-6">
                          <Users className="w-12 h-12 text-teal-600 mx-auto mb-4" />
                          <h4 className="font-quicksand font-bold text-[#0067AC] mb-2">Identidad</h4>
                          <p className="text-sm text-gray-600 font-nunito">
                            Fortalece el sentido de pertenencia y la identidad institucional.
                          </p>
                        </CardContent>
                      </Card>
                    </div>

                    <div className="bg-[#EAEAEA]/50 rounded-2xl p-8 text-center">
                      <h4 className="font-quicksand font-bold text-[#0067AC] mb-4">Puntos de Venta Autorizados</h4>
                      <p className="text-gray-600 font-nunito mb-6">
                        Adquiere el uniforme oficial únicamente en nuestros puntos de venta autorizados para garantizar
                        la calidad y especificaciones correctas.
                      </p>
                      <div className="grid md:grid-cols-2 gap-4 text-left">
                        <div className="bg-white/50 rounded-lg p-4">
                          <h5 className="font-quicksand font-bold text-[#0067AC] mb-2">Almacén Escolar</h5>
                          <p className="text-sm text-gray-600 font-nunito">
                            Av. Principal 456, Local 12
                            <br />
                            Tel: (04) 987-6543
                            <br />
                            Lun-Vie: 9:00 AM - 6:00 PM
                          </p>
                        </div>
                        <div className="bg-white/50 rounded-lg p-4">
                          <h5 className="font-quicksand font-bold text-[#0067AC] mb-2">Uniformes Predelta</h5>
                          <p className="text-sm text-gray-600 font-nunito">
                            Centro Comercial Plaza Norte
                            <br />
                            Tel: (04) 876-5432
                            <br />
                            Lun-Sab: 10:00 AM - 8:00 PM
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Lista de Útiles */}
            <TabsContent value="utiles">
              <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-xl">
                <CardHeader className="bg-purple-100 text-center">
                  <CardTitle className="font-quicksand text-[#0067AC] flex items-center justify-center gap-3">
                    <ShoppingBag className="w-6 h-6" />
                    Lista de Útiles Escolares
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-8">
                  <div className="max-w-4xl mx-auto">
                    <div className="text-center mb-8">
                      <h3 className="text-2xl font-quicksand font-bold text-[#0067AC] mb-4">
                        Útiles por Nivel Educativo
                      </h3>
                      <p className="text-lg text-gray-600 font-nunito">
                        Encuentra la lista completa de útiles escolares organizados por nivel educativo
                      </p>
                    </div>

                    <div className="grid lg:grid-cols-3 gap-8 mb-8">
                      {/* Inicial I */}
                      <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-0 hover:shadow-lg transition-shadow">
                        <CardHeader className="bg-blue-200/50 text-center">
                          <CardTitle className="font-quicksand text-blue-700">Inicial I (1-2 años)</CardTitle>
                        </CardHeader>
                        <CardContent className="p-6">
                          <ul className="space-y-2 text-sm text-gray-700 font-nunito">
                            <li>• 1 Mochila pequeña con nombre</li>
                            <li>• 2 Mudas de ropa completas</li>
                            <li>• 1 Paquete de pañales (si aplica)</li>
                            <li>• 1 Toalla pequeña</li>
                            <li>• 1 Cepillo de dientes</li>
                            <li>• 1 Vaso plástico con nombre</li>
                            <li>• 2 Baberos</li>
                            <li>• 1 Manta pequeña</li>
                          </ul>
                          <Button className="w-full mt-4 bg-blue-600 hover:bg-blue-700 text-white font-nunito font-semibold rounded-full">
                            <Download className="mr-2 w-4 h-4" />
                            Descargar Lista
                          </Button>
                        </CardContent>
                      </Card>

                      {/* Inicial II */}
                      <Card className="bg-gradient-to-br from-pink-50 to-pink-100 border-0 hover:shadow-lg transition-shadow">
                        <CardHeader className="bg-pink-200/50 text-center">
                          <CardTitle className="font-quicksand text-pink-700">Inicial II (3-4 años)</CardTitle>
                        </CardHeader>
                        <CardContent className="p-6">
                          <ul className="space-y-2 text-sm text-gray-700 font-nunito">
                            <li>• 1 Mochila mediana</li>
                            <li>• 12 Crayones gruesos</li>
                            <li>• 2 Lápices triangulares</li>
                            <li>• 1 Borrador grande</li>
                            <li>• 1 Tijera punta roma</li>
                            <li>• 2 Barras de pegamento</li>
                            <li>• 1 Cuaderno de dibujo</li>
                            <li>• 1 Delantal de arte</li>
                            <li>• 1 Lonchera térmica</li>
                          </ul>
                          <Button className="w-full mt-4 bg-pink-600 hover:bg-pink-700 text-white font-nunito font-semibold rounded-full">
                            <Download className="mr-2 w-4 h-4" />
                            Descargar Lista
                          </Button>
                        </CardContent>
                      </Card>

                      {/* Primero de Básica */}
                      <Card className="bg-gradient-to-br from-green-50 to-green-100 border-0 hover:shadow-lg transition-shadow">
                        <CardHeader className="bg-green-200/50 text-center">
                          <CardTitle className="font-quicksand text-green-700">Primero de Básica (5-6 años)</CardTitle>
                        </CardHeader>
                        <CardContent className="p-6">
                          <ul className="space-y-2 text-sm text-gray-700 font-nunito">
                            <li>• 1 Mochila con ruedas</li>
                            <li>• 6 Lápices HB</li>
                            <li>• 12 Colores de madera</li>
                            <li>• 1 Regla de 20cm</li>
                            <li>• 3 Cuadernos cuadriculados</li>
                            <li>• 2 Cuadernos rayados</li>
                            <li>• 1 Cartuchera completa</li>
                            <li>• 1 Agenda escolar</li>
                            <li>• Material de arte variado</li>
                          </ul>
                          <Button className="w-full mt-4 bg-green-600 hover:bg-green-700 text-white font-nunito font-semibold rounded-full">
                            <Download className="mr-2 w-4 h-4" />
                            Descargar Lista
                          </Button>
                        </CardContent>
                      </Card>
                    </div>

                    <div className="bg-[#EAEAEA]/50 rounded-2xl p-8">
                      <div className="text-center mb-6">
                        <BookOpen className="w-16 h-16 text-[#0067AC] mx-auto mb-4" />
                        <h4 className="font-quicksand font-bold text-[#0067AC] mb-4">Información Importante</h4>
                      </div>

                      <div className="grid md:grid-cols-2 gap-6 text-left">
                        <div>
                          <h5 className="font-quicksand font-bold text-[#0067AC] mb-3">Recomendaciones:</h5>
                          <ul className="space-y-2 text-sm text-gray-600 font-nunito">
                            <li>• Marcar todos los útiles con nombre y apellido</li>
                            <li>• Usar etiquetas resistentes al agua</li>
                            <li>• Revisar periódicamente el estado de los útiles</li>
                            <li>• Reponer materiales según sea necesario</li>
                          </ul>
                        </div>
                        <div>
                          <h5 className="font-quicksand font-bold text-[#0067AC] mb-3">Fechas Importantes:</h5>
                          <ul className="space-y-2 text-sm text-gray-600 font-nunito">
                            <li>• Entrega de listas: Diciembre</li>
                            <li>• Compra recomendada: Enero</li>
                            <li>• Revisión de útiles: Primera semana de clases</li>
                            <li>• Reposición: Según necesidad</li>
                          </ul>
                        </div>
                      </div>

                      <div className="text-center mt-6">
                        <Button className="bg-[#0067AC] hover:bg-[#0067AC]/90 text-white font-nunito font-semibold rounded-full">
                          <FileText className="mr-2 w-4 h-4" />
                          Descargar Todas las Listas
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </section>
    </div>
  )
}
