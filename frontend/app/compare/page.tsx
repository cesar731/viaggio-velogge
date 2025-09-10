"use client"

import { useState, useEffect } from "react"
import { useComparison } from "@/contexts/comparison-context"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Search, Plus, X, Save, Trash2 } from "lucide-react"
import { useAuth } from "@/contexts/auth-context"
import React from "react"

interface Car {
  auto_id: number
  marca: string
  modelo: string
  año: number
  precio: number
  motor: string
  caballos_fuerza: number
  torque: number
  aceleracion_0_100: number
  velocidad_maxima: number
  transmision: string
  traccion: string
  tipo_combustible: string
  consumo_ciudad: number
  consumo_autopista: number
  capacidad_pasajeros: number
  peso: number
  longitud: number
  ancho: number
  altura: number
  imagen_principal_url: string
  nombre_categoria: string
}

export default function ComparePage() {
  const { comparedCars, removeCarFromComparison, clearComparison, maxCars } = useComparison()
  const { user } = useAuth()
  const [availableCars, setAvailableCars] = useState<Car[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [loading, setLoading] = useState(false)
  const [comparisonName, setComparisonName] = useState("")

  useEffect(() => {
    fetchAvailableCars()
  }, [])

  const fetchAvailableCars = async () => {
    try {
      const response = await fetch("/api/cars")
      if (response.ok) {
        const data = await response.json()
        setAvailableCars(data.cars || [])
      }
    } catch (error) {
      console.error("Error fetching cars:", error)
    }
  }

  const filteredCars = availableCars.filter(
    (car) =>
      `${car.marca} ${car.modelo}`.toLowerCase().includes(searchTerm.toLowerCase()) &&
      !comparedCars.some((compared) => compared.auto_id === car.auto_id),
  )

  const saveComparison = async () => {
    if (!user || comparedCars.length === 0) return

    setLoading(true)
    try {
      const response = await fetch("/api/compare/save", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          carIds: comparedCars.map((car) => car.auto_id),
          nombre: comparisonName || `Comparación ${new Date().toLocaleDateString()}`,
        }),
      })

      if (response.ok) {
        alert("Comparación guardada exitosamente")
        setComparisonName("")
      }
    } catch (error) {
      console.error("Error saving comparison:", error)
    } finally {
      setLoading(false)
    }
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("es-MX", {
      style: "currency",
      currency: "MXN",
    }).format(price)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-8">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-slate-900 mb-4">Comparador de Automóviles</h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Compara hasta {maxCars} vehículos lado a lado para encontrar el perfecto para ti
          </p>
        </div>

        {/* Car Selection */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Plus className="h-5 w-5" />
              Agregar Vehículos a Comparar
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="mb-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-4 w-4" />
                <Input
                  placeholder="Buscar por marca o modelo..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-h-96 overflow-y-auto">
              {filteredCars.slice(0, 12).map((car) => (
                <CarSelectionCard key={car.auto_id} car={car} />
              ))}
            </div>

            {comparedCars.length >= maxCars && (
              <p className="text-center text-slate-500 mt-4">Máximo {maxCars} vehículos permitidos para comparar</p>
            )}
          </CardContent>
        </Card>

        {/* Comparison Table */}
        {comparedCars.length > 0 && (
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Comparación de Vehículos</CardTitle>
                <div className="flex gap-2">
                  {user && (
                    <div className="flex gap-2">
                      <Input
                        placeholder="Nombre de la comparación"
                        value={comparisonName}
                        onChange={(e) => setComparisonName(e.target.value)}
                        className="w-48"
                      />
                      <Button onClick={saveComparison} disabled={loading}>
                        <Save className="h-4 w-4 mr-2" />
                        Guardar
                      </Button>
                    </div>
                  )}
                  <Button variant="outline" onClick={clearComparison}>
                    <Trash2 className="h-4 w-4 mr-2" />
                    Limpiar
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <ComparisonTable cars={comparedCars} />
            </CardContent>
          </Card>
        )}

        {comparedCars.length === 0 && (
          <Card>
            <CardContent className="text-center py-12">
              <div className="text-slate-400 mb-4">
                <Search className="h-16 w-16 mx-auto mb-4" />
              </div>
              <h3 className="text-xl font-semibold text-slate-600 mb-2">No hay vehículos seleccionados</h3>
              <p className="text-slate-500">Selecciona vehículos de la lista superior para comenzar a comparar</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}

function CarSelectionCard({ car }: { car: Car }) {
  const { addCarToComparison, comparedCars, maxCars } = useComparison()

  const canAdd = comparedCars.length < maxCars

  return (
    <div className="border rounded-lg p-4 hover:shadow-md transition-shadow">
      <div className="flex items-center gap-3">
        <img
          src={car.imagen_principal_url || "/placeholder.svg?height=60&width=80"}
          alt={`${car.marca} ${car.modelo}`}
          className="w-20 h-15 object-cover rounded"
        />
        <div className="flex-1">
          <h4 className="font-semibold text-sm">
            {car.marca} {car.modelo}
          </h4>
          <p className="text-xs text-slate-500">{car.año}</p>
          <p className="text-sm font-medium text-emerald-600">{formatPrice(car.precio)}</p>
        </div>
        <Button size="sm" onClick={() => addCarToComparison(car)} disabled={!canAdd} className="shrink-0">
          <Plus className="h-4 w-4" />
        </Button>
      </div>
    </div>
  )
}

function ComparisonTable({ cars }: { cars: Car[] }) {
  const { removeCarFromComparison } = useComparison()

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("es-MX", {
      style: "currency",
      currency: "MXN",
    }).format(price)
  }

  const comparisonData = [
    {
      category: "Información General",
      fields: [
        { label: "Marca", key: "marca" },
        { label: "Modelo", key: "modelo" },
        { label: "Año", key: "año" },
        { label: "Categoría", key: "nombre_categoria" },
        { label: "Precio", key: "precio", format: formatPrice },
      ],
    },
    {
      category: "Motor y Rendimiento",
      fields: [
        { label: "Motor", key: "motor" },
        { label: "Caballos de Fuerza", key: "caballos_fuerza", suffix: " HP" },
        { label: "Torque", key: "torque", suffix: " Nm" },
        { label: "0-100 km/h", key: "aceleracion_0_100", suffix: " seg" },
        { label: "Velocidad Máxima", key: "velocidad_maxima", suffix: " km/h" },
      ],
    },
    {
      category: "Transmisión y Combustible",
      fields: [
        { label: "Transmisión", key: "transmision" },
        { label: "Tracción", key: "traccion" },
        { label: "Tipo de Combustible", key: "tipo_combustible" },
        { label: "Consumo Ciudad", key: "consumo_ciudad", suffix: " L/100km" },
        { label: "Consumo Autopista", key: "consumo_autopista", suffix: " L/100km" },
      ],
    },
    {
      category: "Dimensiones y Capacidad",
      fields: [
        { label: "Capacidad de Pasajeros", key: "capacidad_pasajeros" },
        { label: "Peso", key: "peso", suffix: " kg" },
        { label: "Longitud", key: "longitud", suffix: " mm" },
        { label: "Ancho", key: "ancho", suffix: " mm" },
        { label: "Altura", key: "altura", suffix: " mm" },
      ],
    },
  ]

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr>
            <th className="text-left p-4 border-b font-semibold">Especificación</th>
            {cars.map((car) => (
              <th key={car.auto_id} className="text-center p-4 border-b min-w-48">
                <div className="space-y-2">
                  <img
                    src={car.imagen_principal_url || "/placeholder.svg?height=100&width=150"}
                    alt={`${car.marca} ${car.modelo}`}
                    className="w-full h-24 object-cover rounded mx-auto"
                  />
                  <div>
                    <h4 className="font-semibold text-sm">
                      {car.marca} {car.modelo}
                    </h4>
                    <p className="text-xs text-slate-500">{car.año}</p>
                  </div>
                  <Button size="sm" variant="outline" onClick={() => removeCarFromComparison(car.auto_id)}>
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {comparisonData.map((category) => (
            <React.Fragment key={category.category}>
              <tr>
                <td colSpan={cars.length + 1} className="p-4 bg-slate-50 border-b">
                  <h3 className="font-semibold text-slate-700">{category.category}</h3>
                </td>
              </tr>
              {category.fields.map((field) => (
                <tr key={field.key} className="border-b hover:bg-slate-50">
                  <td className="p-4 font-medium text-slate-600">{field.label}</td>
                  {cars.map((car) => (
                    <td key={car.auto_id} className="p-4 text-center">
                      {field.format
                        ? field.format(car[field.key as keyof Car] as number)
                        : `${car[field.key as keyof Car] || "N/A"}${field.suffix || ""}`}
                    </td>
                  ))}
                </tr>
              ))}
            </React.Fragment>
          ))}
        </tbody>
      </table>
    </div>
  )
}
