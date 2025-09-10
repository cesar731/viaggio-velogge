"use client"

import { useState, useEffect } from "react"
import { useParams } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel"
import { ArrowLeft, Calendar, Fuel, Gauge, Users, Zap, Settings, MessageSquare } from "lucide-react"

interface CarDetail {
  auto_id: number
  marca: string
  modelo: string
  año: number
  precio: number
  motor?: string
  caballos_fuerza?: number
  torque?: number
  aceleracion_0_100?: number
  velocidad_maxima?: number
  transmision?: string
  traccion?: string
  tipo_combustible?: string
  consumo_ciudad?: number
  consumo_autopista?: number
  capacidad_pasajeros?: number
  peso?: number
  longitud?: number
  ancho?: number
  altura?: number
  descripcion?: string
  imagen_principal_url?: string
  nombre_categoria?: string
}

interface CarImage {
  imagen_id: number
  imagen_url: string
  es_principal: boolean
  descripcion_imagen?: string
}

export default function CarDetailPage() {
  const params = useParams()
  const [car, setCar] = useState<CarDetail | null>(null)
  const [images, setImages] = useState<CarImage[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchCarDetail = async () => {
      try {
        const response = await fetch(`/api/cars/${params.id}`)
        const data = await response.json()

        if (response.ok) {
          setCar(data.car)
          setImages(data.images || [])
        }
      } catch (error) {
        console.error("Error fetching car detail:", error)
      } finally {
        setLoading(false)
      }
    }

    if (params.id) {
      fetchCarDetail()
    }
  }, [params.id])

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("es-MX", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
    }).format(price)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="animate-pulse space-y-6">
            <div className="h-8 bg-muted rounded w-1/4"></div>
            <div className="aspect-video bg-muted rounded-lg"></div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 space-y-4">
                <div className="h-6 bg-muted rounded w-3/4"></div>
                <div className="h-4 bg-muted rounded w-full"></div>
                <div className="h-4 bg-muted rounded w-2/3"></div>
              </div>
              <div className="space-y-4">
                <div className="h-32 bg-muted rounded"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (!car) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-muted-foreground mb-4">Vehículo no encontrado</h1>
          <Button asChild>
            <Link href="/cars">Volver al Portafolio</Link>
          </Button>
        </div>
      </div>
    )
  }

  const allImages =
    images.length > 0
      ? images
      : [
          {
            imagen_id: 0,
            imagen_url: car.imagen_principal_url || "/luxury-car-sleek-design.png",
            es_principal: true,
            descripcion_imagen: `${car.marca} ${car.modelo}`,
          },
        ]

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Back Button */}
        <Button variant="ghost" asChild className="mb-6">
          <Link href="/cars">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Volver al Portafolio
          </Link>
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Image Gallery */}
            <div className="mb-8">
              <Carousel className="w-full">
                <CarouselContent>
                  {allImages.map((image) => (
                    <CarouselItem key={image.imagen_id}>
                      <div className="relative aspect-video rounded-lg overflow-hidden">
                        <Image
                          src={image.imagen_url || "/placeholder.svg"}
                          alt={image.descripcion_imagen || `${car.marca} ${car.modelo}`}
                          fill
                          className="object-cover"
                        />
                      </div>
                    </CarouselItem>
                  ))}
                </CarouselContent>
                {allImages.length > 1 && (
                  <>
                    <CarouselPrevious />
                    <CarouselNext />
                  </>
                )}
              </Carousel>
            </div>

            {/* Car Details Tabs */}
            <Tabs defaultValue="overview" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="overview">Resumen</TabsTrigger>
                <TabsTrigger value="specs">Especificaciones</TabsTrigger>
                <TabsTrigger value="dimensions">Dimensiones</TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Descripción</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground leading-relaxed">
                      {car.descripcion ||
                        `El ${car.marca} ${car.modelo} ${car.año} representa la excelencia en ingeniería automotriz, combinando rendimiento excepcional con lujo refinado.`}
                    </p>
                  </CardContent>
                </Card>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {car.caballos_fuerza && (
                    <Card>
                      <CardContent className="flex items-center gap-3 p-4">
                        <Gauge className="w-8 h-8 text-primary" />
                        <div>
                          <div className="font-semibold">{car.caballos_fuerza} HP</div>
                          <div className="text-sm text-muted-foreground">Potencia</div>
                        </div>
                      </CardContent>
                    </Card>
                  )}

                  {car.aceleracion_0_100 && (
                    <Card>
                      <CardContent className="flex items-center gap-3 p-4">
                        <Zap className="w-8 h-8 text-primary" />
                        <div>
                          <div className="font-semibold">{car.aceleracion_0_100}s</div>
                          <div className="text-sm text-muted-foreground">0-100 km/h</div>
                        </div>
                      </CardContent>
                    </Card>
                  )}

                  {car.velocidad_maxima && (
                    <Card>
                      <CardContent className="flex items-center gap-3 p-4">
                        <Gauge className="w-8 h-8 text-primary" />
                        <div>
                          <div className="font-semibold">{car.velocidad_maxima} km/h</div>
                          <div className="text-sm text-muted-foreground">Vel. Máxima</div>
                        </div>
                      </CardContent>
                    </Card>
                  )}

                  {car.capacidad_pasajeros && (
                    <Card>
                      <CardContent className="flex items-center gap-3 p-4">
                        <Users className="w-8 h-8 text-primary" />
                        <div>
                          <div className="font-semibold">{car.capacidad_pasajeros}</div>
                          <div className="text-sm text-muted-foreground">Pasajeros</div>
                        </div>
                      </CardContent>
                    </Card>
                  )}
                </div>
              </TabsContent>

              <TabsContent value="specs" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Motor y Rendimiento</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {car.motor && (
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Motor:</span>
                        <span className="font-medium">{car.motor}</span>
                      </div>
                    )}
                    {car.caballos_fuerza && (
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Potencia:</span>
                        <span className="font-medium">{car.caballos_fuerza} HP</span>
                      </div>
                    )}
                    {car.torque && (
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Torque:</span>
                        <span className="font-medium">{car.torque} Nm</span>
                      </div>
                    )}
                    {car.transmision && (
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Transmisión:</span>
                        <span className="font-medium">{car.transmision}</span>
                      </div>
                    )}
                    {car.traccion && (
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Tracción:</span>
                        <span className="font-medium">{car.traccion}</span>
                      </div>
                    )}
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Consumo de Combustible</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {car.tipo_combustible && (
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Tipo:</span>
                        <span className="font-medium">{car.tipo_combustible}</span>
                      </div>
                    )}
                    {car.consumo_ciudad && (
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Ciudad:</span>
                        <span className="font-medium">{car.consumo_ciudad} L/100km</span>
                      </div>
                    )}
                    {car.consumo_autopista && (
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Autopista:</span>
                        <span className="font-medium">{car.consumo_autopista} L/100km</span>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="dimensions" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Dimensiones y Peso</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {car.longitud && (
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Longitud:</span>
                        <span className="font-medium">{car.longitud} m</span>
                      </div>
                    )}
                    {car.ancho && (
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Ancho:</span>
                        <span className="font-medium">{car.ancho} m</span>
                      </div>
                    )}
                    {car.altura && (
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Altura:</span>
                        <span className="font-medium">{car.altura} m</span>
                      </div>
                    )}
                    {car.peso && (
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Peso:</span>
                        <span className="font-medium">{car.peso} kg</span>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Price and Basic Info */}
            <Card>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-2xl font-bold">
                      {car.marca} {car.modelo}
                    </CardTitle>
                    <div className="flex items-center gap-2 mt-2">
                      <Calendar className="w-4 h-4 text-muted-foreground" />
                      <span className="text-muted-foreground">{car.año}</span>
                      {car.nombre_categoria && <Badge variant="secondary">{car.nombre_categoria}</Badge>}
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-primary mb-4">{formatPrice(car.precio)}</div>

                <div className="space-y-3 mb-6">
                  <Button className="w-full" size="lg" asChild>
                    <Link href={`/advisory?car=${car.auto_id}`}>
                      <MessageSquare className="w-4 h-4 mr-2" />
                      Solicitar Asesoría
                    </Link>
                  </Button>
                  <Button variant="outline" className="w-full bg-transparent" asChild>
                    <Link href="/compare">Comparar Vehículo</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Quick Specs */}
            <Card>
              <CardHeader>
                <CardTitle>Especificaciones Rápidas</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {car.tipo_combustible && (
                  <div className="flex items-center gap-3">
                    <Fuel className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm">{car.tipo_combustible}</span>
                  </div>
                )}
                {car.transmision && (
                  <div className="flex items-center gap-3">
                    <Settings className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm">{car.transmision}</span>
                  </div>
                )}
                {car.traccion && (
                  <div className="flex items-center gap-3">
                    <Zap className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm">{car.traccion}</span>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
