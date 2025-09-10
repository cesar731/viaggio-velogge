"use client"

import type React from "react"

import Image from "next/image"
import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ShoppingCart, Star, Package, Eye } from "lucide-react"
import { useCart } from "@/contexts/cart-context"
import { useState } from "react"

interface AccessoryCardProps {
  accessory: {
    accesorio_id: number
    nombre: string
    descripcion?: string
    precio: number
    cantidad_inventario: number
    codigo_sku?: string
    imagen_url?: string
    es_destacado: boolean
    categoria_nombre?: string
  }
}

export function AccessoryCard({ accessory }: AccessoryCardProps) {
  const { addItem, isLoading } = useCart()
  const [adding, setAdding] = useState(false)

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("es-MX", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
    }).format(price)
  }

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()

    setAdding(true)
    try {
      await addItem(accessory.accesorio_id, 1)
    } finally {
      setAdding(false)
    }
  }

  return (
    <Card className="group hover:shadow-lg transition-all duration-300 overflow-hidden">
      <div className="relative aspect-square overflow-hidden">
        <Image
          src={accessory.imagen_url || "/placeholder.svg?height=300&width=300&query=car accessory"}
          alt={accessory.nombre}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {accessory.es_destacado && (
          <Badge className="absolute top-3 left-3 bg-accent text-accent-foreground">
            <Star className="w-3 h-3 mr-1" />
            Destacado
          </Badge>
        )}
        {accessory.categoria_nombre && (
          <Badge variant="secondary" className="absolute top-3 right-3">
            {accessory.categoria_nombre}
          </Badge>
        )}
      </div>

      <CardHeader className="pb-3">
        <CardTitle className="text-lg font-bold text-foreground line-clamp-2">{accessory.nombre}</CardTitle>
        {accessory.codigo_sku && (
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <Package className="w-3 h-3" />
            <span>SKU: {accessory.codigo_sku}</span>
          </div>
        )}
      </CardHeader>

      <CardContent className="pt-0">
        {accessory.descripcion && (
          <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{accessory.descripcion}</p>
        )}

        <div className="flex items-center justify-between mb-4">
          <div className="text-2xl font-bold text-primary">{formatPrice(accessory.precio)}</div>
          <div className="text-sm text-muted-foreground">Stock: {accessory.cantidad_inventario}</div>
        </div>

        <div className="flex gap-2">
          <Button
            onClick={handleAddToCart}
            disabled={adding || isLoading || accessory.cantidad_inventario === 0}
            className="flex-1"
          >
            <ShoppingCart className="w-4 h-4 mr-2" />
            {adding ? "Agregando..." : "Agregar"}
          </Button>
          <Button variant="outline" size="icon" asChild>
            <Link href={`/accessories/${accessory.accesorio_id}`}>
              <Eye className="w-4 h-4" />
            </Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
