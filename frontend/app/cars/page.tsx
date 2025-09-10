"use client"

import { useState, useEffect } from "react"
import { CarCard } from "@/components/cars/car-card"
import { CarFilters, type CarFilters as CarFiltersType } from "@/components/cars/car-filters"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search } from "lucide-react"

interface Car {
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

export default function CarsPage() {
  const [cars, setCars] = useState<Car[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [filters, setFilters] = useState<CarFiltersType>({})
  const [page, setPage] = useState(1)
  const [hasMore, setHasMore] = useState(true)

  const fetchCars = async (pageNum = 1, reset = false) => {
    try {
      setLoading(true)
      const params = new URLSearchParams({
        page: pageNum.toString(),
        limit: "12",
        ...Object.fromEntries(Object.entries(filters).filter(([_, value]) => value !== undefined && value !== "")),
      })

      const response = await fetch(`/api/cars?${params}`)
      const data = await response.json()

      if (response.ok) {
        if (reset) {
          setCars(data.cars || [])
        } else {
          setCars((prev) => [...prev, ...(data.cars || [])])
        }
        setHasMore(data.pagination.hasMore)
      }
    } catch (error) {
      console.error("Error fetching cars:", error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    setPage(1)
    fetchCars(1, true)
  }, [filters])

  const handleLoadMore = () => {
    const nextPage = page + 1
    setPage(nextPage)
    fetchCars(nextPage, false)
  }

  const filteredCars = cars.filter((car) => {
    if (!searchTerm) return true
    const searchLower = searchTerm.toLowerCase()
    return (
      car.marca.toLowerCase().includes(searchLower) ||
      car.modelo.toLowerCase().includes(searchLower) ||
      car.nombre_categoria?.toLowerCase().includes(searchLower)
    )
  })

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary/10 to-accent/10 py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-primary mb-4 text-balance">Portafolio de Vehículos</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
              Descubre nuestra exclusiva colección de vehículos premium con especificaciones detalladas
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Search Bar */}
        <div className="mb-6">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <Input
              placeholder="Buscar por marca, modelo o categoría..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {/* Filters */}
        <CarFilters onFiltersChange={setFilters} />

        {/* Results Count */}
        <div className="flex items-center gap-2 mb-6">
          {/* Car icon from lucide-react is used here */}
          <span className="text-muted-foreground">
            {filteredCars.length} vehículo{filteredCars.length !== 1 ? "s" : ""} encontrado
            {filteredCars.length !== 1 ? "s" : ""}
          </span>
        </div>

        {/* Cars Grid */}
        {loading && cars.length === 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="bg-muted rounded-lg aspect-video mb-4"></div>
                <div className="space-y-2">
                  <div className="h-4 bg-muted rounded w-3/4"></div>
                  <div className="h-4 bg-muted rounded w-1/2"></div>
                </div>
              </div>
            ))}
          </div>
        ) : filteredCars.length > 0 ? (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8">
              {filteredCars.map((car) => (
                <CarCard key={car.auto_id} car={car} />
              ))}
            </div>

            {hasMore && !searchTerm && (
              <div className="text-center">
                <Button onClick={handleLoadMore} disabled={loading} variant="outline" size="lg">
                  {loading ? "Cargando..." : "Cargar Más Vehículos"}
                </Button>
              </div>
            )}
          </>
        ) : (
          <div className="text-center py-12">
            {/* Car icon from lucide-react is used here */}
            <h3 className="text-xl font-semibold text-muted-foreground mb-2">No se encontraron vehículos</h3>
            <p className="text-muted-foreground">Intenta ajustar los filtros o términos de búsqueda</p>
          </div>
        )}
      </div>
    </div>
  )
}
