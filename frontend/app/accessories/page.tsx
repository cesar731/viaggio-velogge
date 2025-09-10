"use client"

import { useState, useEffect } from "react"
import { AccessoryCard } from "@/components/accessories/accessory-card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Search, Filter, Package } from "lucide-react"

interface Accessory {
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

interface Category {
  categoria_id: number
  nombre: string
  descripcion?: string
}

export default function AccessoriesPage() {
  const [accessories, setAccessories] = useState<Accessory[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState<string>("all") // Updated default value
  const [page, setPage] = useState(1)
  const [hasMore, setHasMore] = useState(true)

  const fetchAccessories = async (pageNum = 1, reset = false) => {
    try {
      setLoading(true)
      const params = new URLSearchParams({
        page: pageNum.toString(),
        limit: "12",
        ...(selectedCategory !== "all" && { categoria: selectedCategory }),
        ...(searchTerm && { search: searchTerm }),
      })

      const response = await fetch(`/api/accessories?${params}`)
      const data = await response.json()

      if (response.ok) {
        if (reset) {
          setAccessories(data.accessories || [])
        } else {
          setAccessories((prev) => [...prev, ...(data.accessories || [])])
        }
        setHasMore(data.pagination.hasMore)
      }
    } catch (error) {
      console.error("Error fetching accessories:", error)
    } finally {
      setLoading(false)
    }
  }

  const fetchCategories = async () => {
    try {
      const response = await fetch("/api/accessories/categories")
      const data = await response.json()

      if (response.ok) {
        setCategories(data.categories || [])
      }
    } catch (error) {
      console.error("Error fetching categories:", error)
    }
  }

  useEffect(() => {
    fetchCategories()
  }, [])

  useEffect(() => {
    setPage(1)
    fetchAccessories(1, true)
  }, [selectedCategory, searchTerm])

  const handleLoadMore = () => {
    const nextPage = page + 1
    setPage(nextPage)
    fetchAccessories(nextPage, false)
  }

  const clearFilters = () => {
    setSearchTerm("")
    setSelectedCategory("all") // Updated default value
  }

  const hasActiveFilters = searchTerm || selectedCategory !== "all"

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-gradient-to-r from-accent/10 to-primary/10 py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-primary mb-4 text-balance">Tienda de Accesorios</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
              Encuentra accesorios premium y originales para tu vehículo
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Search and Filters */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Filter className="w-5 h-5" />
              Buscar y Filtrar
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input
                  placeholder="Buscar accesorios..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>

              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger>
                  <SelectValue placeholder="Todas las categorías" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todas las categorías</SelectItem>
                  {categories.map((category) => (
                    <SelectItem key={category.categoria_id} value={category.categoria_id.toString()}>
                      {category.nombre}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              {hasActiveFilters && (
                <Button variant="outline" onClick={clearFilters}>
                  Limpiar Filtros
                </Button>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Results Count */}
        <div className="flex items-center gap-2 mb-6">
          <Package className="w-5 h-5 text-primary" />
          <span className="text-muted-foreground">
            {accessories.length} accesorio{accessories.length !== 1 ? "s" : ""} encontrado
            {accessories.length !== 1 ? "s" : ""}
          </span>
          {hasActiveFilters && <Badge variant="secondary">Filtros aplicados</Badge>}
        </div>

        {/* Accessories Grid */}
        {loading && accessories.length === 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="bg-muted rounded-lg aspect-square mb-4"></div>
                <div className="space-y-2">
                  <div className="h-4 bg-muted rounded w-3/4"></div>
                  <div className="h-4 bg-muted rounded w-1/2"></div>
                </div>
              </div>
            ))}
          </div>
        ) : accessories.length > 0 ? (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8">
              {accessories.map((accessory) => (
                <AccessoryCard key={accessory.accesorio_id} accessory={accessory} />
              ))}
            </div>

            {hasMore && (
              <div className="text-center">
                <Button onClick={handleLoadMore} disabled={loading} variant="outline" size="lg">
                  {loading ? "Cargando..." : "Cargar Más Accesorios"}
                </Button>
              </div>
            )}
          </>
        ) : (
          <div className="text-center py-12">
            <Package className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-muted-foreground mb-2">No se encontraron accesorios</h3>
            <p className="text-muted-foreground">Intenta ajustar los filtros o términos de búsqueda</p>
          </div>
        )}
      </div>
    </div>
  )
}
