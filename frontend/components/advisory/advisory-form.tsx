"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { MessageSquare, Car, Send } from "lucide-react"
import { useAuth } from "@/contexts/auth-context"

interface CarOption {
  auto_id: number
  marca: string
  modelo: string
  año: number
}

export function AdvisoryForm() {
  const [formData, setFormData] = useState({
    asunto: "",
    mensaje: "",
    auto_id: "none", // Updated default value to 'none'
  })
  const [cars, setCars] = useState<CarOption[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState(false)

  const { user } = useAuth()
  const router = useRouter()
  const searchParams = useSearchParams()

  // Pre-select car if provided in URL
  useEffect(() => {
    const carId = searchParams.get("car")
    if (carId) {
      setFormData((prev) => ({ ...prev, auto_id: carId }))
    }
  }, [searchParams])

  // Fetch available cars
  useEffect(() => {
    const fetchCars = async () => {
      try {
        const response = await fetch("/api/cars?limit=100")
        const data = await response.json()

        if (response.ok) {
          setCars(data.cars || [])
        }
      } catch (error) {
        console.error("Error fetching cars:", error)
      }
    }

    fetchCars()
  }, [])

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!user) {
      router.push("/login")
      return
    }

    setIsLoading(true)
    setError("")

    try {
      const response = await fetch("/api/advisory", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("auth_token")}`,
        },
        body: JSON.stringify({
          asunto: formData.asunto,
          mensaje: formData.mensaje,
          auto_id: formData.auto_id === "none" ? undefined : Number.parseInt(formData.auto_id),
        }),
      })

      if (response.ok) {
        setSuccess(true)
        setFormData({ asunto: "", mensaje: "", auto_id: "none" }) // Updated default value to 'none'
      } else {
        const data = await response.json()
        setError(data.error || "Error al enviar la asesoría")
      }
    } catch (error) {
      setError("Error al enviar la asesoría. Por favor, intenta de nuevo.")
    } finally {
      setIsLoading(false)
    }
  }

  if (!user) {
    return (
      <Card>
        <CardContent className="pt-6">
          <div className="text-center">
            <MessageSquare className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">Inicia sesión para solicitar asesoría</h3>
            <p className="text-muted-foreground mb-4">
              Necesitas una cuenta para poder solicitar asesorías personalizadas
            </p>
            <Button asChild>
              <a href="/login">Iniciar Sesión</a>
            </Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  if (success) {
    return (
      <Card>
        <CardContent className="pt-6">
          <div className="text-center">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <MessageSquare className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-lg font-semibold mb-2">¡Asesoría enviada exitosamente!</h3>
            <p className="text-muted-foreground mb-4">
              Hemos recibido tu solicitud. Uno de nuestros asesores te contactará pronto.
            </p>
            <div className="flex gap-2 justify-center">
              <Button onClick={() => setSuccess(false)}>Enviar otra asesoría</Button>
              <Button variant="outline" asChild>
                <a href="/dashboard">Ver mis asesorías</a>
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <MessageSquare className="w-5 h-5" />
          Solicitar Asesoría Personalizada
        </CardTitle>
        <CardDescription>
          Nuestros expertos están aquí para ayudarte con cualquier consulta sobre vehículos
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {error && <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md">{error}</div>}

          <div className="space-y-2">
            <Label htmlFor="asunto">Asunto *</Label>
            <Input
              id="asunto"
              placeholder="¿En qué podemos ayudarte?"
              value={formData.asunto}
              onChange={(e) => handleChange("asunto", e.target.value)}
              required
              disabled={isLoading}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="auto_id">Vehículo de interés (Opcional)</Label>
            <Select value={formData.auto_id} onValueChange={(value) => handleChange("auto_id", value)}>
              <SelectTrigger>
                <SelectValue placeholder="Selecciona un vehículo" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="none">Ninguno específico</SelectItem> {/* Updated value to 'none' */}
                {cars.map((car) => (
                  <SelectItem key={car.auto_id} value={car.auto_id.toString()}>
                    <div className="flex items-center gap-2">
                      <Car className="w-4 h-4" />
                      {car.marca} {car.modelo} {car.año}
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="mensaje">Mensaje *</Label>
            <Textarea
              id="mensaje"
              placeholder="Describe tu consulta en detalle..."
              value={formData.mensaje}
              onChange={(e) => handleChange("mensaje", e.target.value)}
              required
              disabled={isLoading}
              rows={6}
            />
          </div>

          <Button type="submit" className="w-full" disabled={isLoading}>
            {isLoading ? (
              "Enviando..."
            ) : (
              <>
                <Send className="w-4 h-4 mr-2" />
                Enviar Asesoría
              </>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
