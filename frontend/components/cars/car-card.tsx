"use client"

import Image from "next/image"
import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Fuel, Gauge, Users, Calendar, DollarSign, Eye } from "lucide-react"

interface CarCardProps {
  car: {
    auto_id: number
    marca: string
    modelo: string
    año: number
    precio: number
    caballos_fuerza?: number
    tipo_combustible?: string
    capacidad_pasajeros?: number
    imagen_principal_url?: string
    nombre_categoria?: string
    descripcion?: string
  }
}

export function CarCard({ car }: CarCardProps) {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("es-MX", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
    }).format(price)
  }

  return (
    <Card className="group hover:shadow-lg transition-all duration-300 overflow-hidden">
      <div className="relative aspect-video overflow-hidden">
        <Image
          src={car.imagen_principal_url || "/placeholder.svg?height=300&width=400&query=luxury car"}
          alt={`${car.marca} ${car.modelo}`}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {car.nombre_categoria && (
          <Badge className="absolute top-3 left-3 bg-primary/90 text-primary-foreground">{car.nombre_categoria}</Badge>
        )}
        <div className="absolute top-3 right-3 bg-background/90 backdrop-blur-sm rounded-full p-2">
          <DollarSign className="w-4 h-4 text-primary" />
        </div>
      </div>

      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="text-lg font-bold text-foreground">
              {car.marca} {car.modelo}
            </CardTitle>
            <div className="flex items-center gap-2 mt-1">
              <Calendar className="w-4 h-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">{car.año}</span>
            </div>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-primary">{formatPrice(car.precio)}</div>
          </div>
        </div>
      </CardHeader>

      <CardContent className="pt-0">
        {car.descripcion && <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{car.descripcion}</p>}

        <div className="flex flex-wrap gap-2 mb-4">
          {car.caballos_fuerza && (
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <Gauge className="w-3 h-3" />
              <span>{car.caballos_fuerza} HP</span>
            </div>
          )}
          {car.tipo_combustible && (
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <Fuel className="w-3 h-3" />
              <span>{car.tipo_combustible}</span>
            </div>
          )}
          {car.capacidad_pasajeros && (
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <Users className="w-3 h-3" />
              <span>{car.capacidad_pasajeros} personas</span>
            </div>
          )}
        </div>

        <Button asChild className="w-full">
          <Link href={`/cars/${car.auto_id}`}>
            <Eye className="w-4 h-4 mr-2" />
            Ver Detalles
          </Link>
        </Button>
      </CardContent>
    </Card>
  )
}
