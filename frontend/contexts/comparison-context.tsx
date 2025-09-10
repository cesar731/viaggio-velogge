"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"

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

interface ComparisonContextType {
  comparedCars: Car[]
  addCarToComparison: (car: Car) => void
  removeCarFromComparison: (carId: number) => void
  clearComparison: () => void
  isCarInComparison: (carId: number) => boolean
  maxCars: number
}

const ComparisonContext = createContext<ComparisonContextType | undefined>(undefined)

export function ComparisonProvider({ children }: { children: React.ReactNode }) {
  const [comparedCars, setComparedCars] = useState<Car[]>([])
  const maxCars = 4

  // Load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem("comparedCars")
    if (saved) {
      try {
        setComparedCars(JSON.parse(saved))
      } catch (error) {
        console.error("Error loading comparison data:", error)
      }
    }
  }, [])

  // Save to localStorage when cars change
  useEffect(() => {
    localStorage.setItem("comparedCars", JSON.stringify(comparedCars))
  }, [comparedCars])

  const addCarToComparison = (car: Car) => {
    setComparedCars((prev) => {
      if (prev.length >= maxCars) return prev
      if (prev.some((c) => c.auto_id === car.auto_id)) return prev
      return [...prev, car]
    })
  }

  const removeCarFromComparison = (carId: number) => {
    setComparedCars((prev) => prev.filter((car) => car.auto_id !== carId))
  }

  const clearComparison = () => {
    setComparedCars([])
  }

  const isCarInComparison = (carId: number) => {
    return comparedCars.some((car) => car.auto_id === carId)
  }

  return (
    <ComparisonContext.Provider
      value={{
        comparedCars,
        addCarToComparison,
        removeCarFromComparison,
        clearComparison,
        isCarInComparison,
        maxCars,
      }}
    >
      {children}
    </ComparisonContext.Provider>
  )
}

export function useComparison() {
  const context = useContext(ComparisonContext)
  if (context === undefined) {
    throw new Error("useComparison must be used within a ComparisonProvider")
  }
  return context
}
