"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Upload, ArrowLeft } from "lucide-react"
import { useAuth } from "@/contexts/auth-context"
import Link from "next/link"

export default function UploadGalleryPage() {
  const { user } = useAuth()
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    titulo: "",
    descripcion: "",
    marca: "",
    modelo: "",
    año: new Date().getFullYear(),
    imagen_url: "",
    modificaciones: "",
  })

  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-8">
        <div className="container mx-auto px-4">
          <Card className="max-w-md mx-auto">
            <CardContent className="text-center py-12">
              <h3 className="text-xl font-semibold text-slate-600 mb-2">Acceso Requerido</h3>
              <p className="text-slate-500 mb-4">Debes iniciar sesión para subir tu auto a la galería</p>
              <Link href="/login">
                <Button>Iniciar Sesión</Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const response = await fetch("/api/gallery", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        router.push("/gallery")
      } else {
        const error = await response.json()
        alert(error.error || "Error al subir el auto")
      }
    } catch (error) {
      console.error("Error uploading gallery entry:", error)
      alert("Error al subir el auto")
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: name === "año" ? Number.parseInt(value) || new Date().getFullYear() : value,
    }))
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-8">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <Link href="/gallery">
              <Button variant="outline" className="mb-4 bg-transparent">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Volver a la Galería
              </Button>
            </Link>
            <h1 className="text-3xl font-bold text-slate-900 mb-2">Subir mi Auto</h1>
            <p className="text-slate-600">Comparte tu automóvil con la comunidad de ViaggioVelogge</p>
          </div>

          {/* Upload Form */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Upload className="h-5 w-5" />
                Información del Vehículo
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <Label htmlFor="titulo">Título *</Label>
                  <Input
                    id="titulo"
                    name="titulo"
                    value={formData.titulo}
                    onChange={handleChange}
                    placeholder="Ej: Mi BMW M3 modificado"
                    required
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <Label htmlFor="marca">Marca *</Label>
                    <Input
                      id="marca"
                      name="marca"
                      value={formData.marca}
                      onChange={handleChange}
                      placeholder="BMW"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="modelo">Modelo *</Label>
                    <Input
                      id="modelo"
                      name="modelo"
                      value={formData.modelo}
                      onChange={handleChange}
                      placeholder="M3"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="año">Año *</Label>
                    <Input
                      id="año"
                      name="año"
                      type="number"
                      value={formData.año}
                      onChange={handleChange}
                      min="1900"
                      max={new Date().getFullYear() + 1}
                      required
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="imagen_url">URL de la Imagen *</Label>
                  <Input
                    id="imagen_url"
                    name="imagen_url"
                    type="url"
                    value={formData.imagen_url}
                    onChange={handleChange}
                    placeholder="https://ejemplo.com/mi-auto.jpg"
                    required
                  />
                  <p className="text-sm text-slate-500 mt-1">
                    Sube tu imagen a un servicio como Imgur y pega el enlace aquí
                  </p>
                </div>

                <div>
                  <Label htmlFor="descripcion">Descripción</Label>
                  <Textarea
                    id="descripcion"
                    name="descripcion"
                    value={formData.descripcion}
                    onChange={handleChange}
                    placeholder="Cuéntanos sobre tu auto..."
                    rows={4}
                  />
                </div>

                <div>
                  <Label htmlFor="modificaciones">Modificaciones</Label>
                  <Textarea
                    id="modificaciones"
                    name="modificaciones"
                    value={formData.modificaciones}
                    onChange={handleChange}
                    placeholder="Describe las modificaciones que le has hecho..."
                    rows={3}
                  />
                </div>

                <div className="flex gap-4">
                  <Button type="submit" disabled={loading} className="flex-1">
                    {loading ? "Subiendo..." : "Subir Auto"}
                  </Button>
                  <Link href="/gallery">
                    <Button type="button" variant="outline">
                      Cancelar
                    </Button>
                  </Link>
                </div>
              </form>
            </CardContent>
          </Card>

          <div className="mt-6 p-4 bg-blue-50 rounded-lg">
            <h3 className="font-semibold text-blue-900 mb-2">Nota importante</h3>
            <p className="text-sm text-blue-800">
              Tu auto será revisado por nuestro equipo antes de aparecer en la galería pública. Recibirás una
              notificación una vez que sea aprobado.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
