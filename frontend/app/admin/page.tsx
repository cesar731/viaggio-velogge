"use client"

import { useState, useEffect } from "react"
import { useAuth } from "@/contexts/auth-context"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Users, Car, MessageSquare, Camera, Settings, BarChart3, CheckCircle, XCircle, Clock } from "lucide-react"
import Link from "next/link"

interface Stats {
  totalUsers: number
  totalCars: number
  pendingAdvisories: number
  pendingGallery: number
}

export default function AdminPage() {
  const { user } = useAuth()
  const [stats, setStats] = useState<Stats>({
    totalUsers: 0,
    totalCars: 0,
    pendingAdvisories: 0,
    pendingGallery: 0,
  })
  const [galleryEntries, setGalleryEntries] = useState<any[]>([])
  const [advisories, setAdvisories] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (user && (user.nombre_rol === "administrador" || user.nombre_rol === "asesor")) {
      fetchData()
    }
  }, [user])

  const fetchData = async () => {
    try {
      // Fetch pending gallery entries
      const galleryResponse = await fetch("/api/gallery?estado=pendiente")
      if (galleryResponse.ok) {
        const galleryData = await galleryResponse.json()
        setGalleryEntries(galleryData.entries || [])
      }

      // Fetch pending advisories
      const advisoryResponse = await fetch("/api/advisory?estado=pendiente")
      if (advisoryResponse.ok) {
        const advisoryData = await advisoryResponse.json()
        setAdvisories(advisoryData.advisories || [])
      }

      // Set mock stats for now
      setStats({
        totalUsers: 156,
        totalCars: 45,
        pendingAdvisories: advisories.length,
        pendingGallery: galleryEntries.length,
      })
    } catch (error) {
      console.error("Error fetching admin data:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleGalleryAction = async (entryId: number, action: "approve" | "reject") => {
    try {
      const response = await fetch(`/api/gallery/${entryId}/moderate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action }),
      })

      if (response.ok) {
        fetchData() // Refresh data
      }
    } catch (error) {
      console.error("Error moderating gallery entry:", error)
    }
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-8">
        <div className="container mx-auto px-4">
          <Card className="max-w-md mx-auto">
            <CardContent className="text-center py-12">
              <h3 className="text-xl font-semibold text-slate-600 mb-2">Acceso Requerido</h3>
              <p className="text-slate-500 mb-4">Debes iniciar sesión para acceder al panel de administración</p>
              <Link href="/login">
                <Button>Iniciar Sesión</Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  if (user.nombre_rol !== "administrador" && user.nombre_rol !== "asesor") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-8">
        <div className="container mx-auto px-4">
          <Card className="max-w-md mx-auto">
            <CardContent className="text-center py-12">
              <h3 className="text-xl font-semibold text-slate-600 mb-2">Acceso Denegado</h3>
              <p className="text-slate-500 mb-4">No tienes permisos para acceder a esta área</p>
              <Link href="/">
                <Button>Volver al Inicio</Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">
            Panel de {user.nombre_rol === "administrador" ? "Administración" : "Asesor"}
          </h1>
          <p className="text-slate-600">Gestiona el contenido y las operaciones de ViaggioVelogge</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600">Total Usuarios</p>
                  <p className="text-2xl font-bold text-slate-900">{stats.totalUsers}</p>
                </div>
                <Users className="h-8 w-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600">Total Autos</p>
                  <p className="text-2xl font-bold text-slate-900">{stats.totalCars}</p>
                </div>
                <Car className="h-8 w-8 text-emerald-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600">Asesorías Pendientes</p>
                  <p className="text-2xl font-bold text-slate-900">{stats.pendingAdvisories}</p>
                </div>
                <MessageSquare className="h-8 w-8 text-orange-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600">Galería Pendiente</p>
                  <p className="text-2xl font-bold text-slate-900">{stats.pendingGallery}</p>
                </div>
                <Camera className="h-8 w-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Management Tabs */}
        <Tabs defaultValue="gallery" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="gallery">Moderar Galería</TabsTrigger>
            <TabsTrigger value="advisories">Asesorías</TabsTrigger>
            <TabsTrigger value="cars">Gestionar Autos</TabsTrigger>
            <TabsTrigger value="analytics">Analíticas</TabsTrigger>
          </TabsList>

          {/* Gallery Moderation */}
          <TabsContent value="gallery">
            <Card>
              <CardHeader>
                <CardTitle>Moderar Galería de Usuarios</CardTitle>
              </CardHeader>
              <CardContent>
                {galleryEntries.length === 0 ? (
                  <p className="text-center text-slate-500 py-8">No hay entradas pendientes de moderación</p>
                ) : (
                  <div className="space-y-4">
                    {galleryEntries.map((entry) => (
                      <div key={entry.galeria_id} className="border rounded-lg p-4">
                        <div className="flex items-start gap-4">
                          <img
                            src={entry.imagen_url || "/placeholder.svg?height=100&width=150"}
                            alt={entry.titulo}
                            className="w-24 h-16 object-cover rounded"
                          />
                          <div className="flex-1">
                            <h4 className="font-semibold">{entry.titulo}</h4>
                            <p className="text-sm text-slate-600">
                              {entry.marca} {entry.modelo} ({entry.año})
                            </p>
                            <p className="text-sm text-slate-500 mt-1">Por: {entry.nombre_usuario}</p>
                            <p className="text-sm text-slate-600 mt-2 line-clamp-2">{entry.descripcion}</p>
                          </div>
                          <div className="flex gap-2">
                            <Button
                              size="sm"
                              onClick={() => handleGalleryAction(entry.galeria_id, "approve")}
                              className="bg-green-600 hover:bg-green-700"
                            >
                              <CheckCircle className="h-4 w-4 mr-1" />
                              Aprobar
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleGalleryAction(entry.galeria_id, "reject")}
                            >
                              <XCircle className="h-4 w-4 mr-1" />
                              Rechazar
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Advisories Management */}
          <TabsContent value="advisories">
            <Card>
              <CardHeader>
                <CardTitle>Gestionar Asesorías</CardTitle>
              </CardHeader>
              <CardContent>
                {advisories.length === 0 ? (
                  <p className="text-center text-slate-500 py-8">No hay asesorías pendientes</p>
                ) : (
                  <div className="space-y-4">
                    {advisories.map((advisory) => (
                      <div key={advisory.asesoria_id} className="border rounded-lg p-4">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <h4 className="font-semibold">{advisory.asunto}</h4>
                            <p className="text-sm text-slate-600">
                              Cliente: {advisory.nombre} {advisory.apellido}
                            </p>
                            <p className="text-sm text-slate-500">
                              {new Date(advisory.fecha_creacion).toLocaleDateString()}
                            </p>
                            <p className="text-sm text-slate-600 mt-2 line-clamp-2">{advisory.mensaje}</p>
                          </div>
                          <div className="flex items-center gap-2">
                            <Badge variant="outline">
                              <Clock className="h-3 w-3 mr-1" />
                              Pendiente
                            </Badge>
                            <Link href={`/advisory/${advisory.asesoria_id}`}>
                              <Button size="sm">Responder</Button>
                            </Link>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Cars Management */}
          <TabsContent value="cars">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Gestionar Automóviles</CardTitle>
                  <Button asChild>
                    <Link href="/admin/cars/new">Agregar Auto</Link>
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-center text-slate-500 py-8">Funcionalidad de gestión de autos en desarrollo</p>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Analytics */}
          <TabsContent value="analytics">
            <Card>
              <CardHeader>
                <CardTitle>Analíticas y Reportes</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="p-6 bg-blue-50 rounded-lg">
                    <div className="flex items-center gap-3 mb-4">
                      <BarChart3 className="h-8 w-8 text-blue-600" />
                      <h3 className="font-semibold text-blue-900">Actividad del Mes</h3>
                    </div>
                    <div className="space-y-2">
                      <p className="text-sm text-blue-800">Nuevos usuarios: 23</p>
                      <p className="text-sm text-blue-800">Asesorías completadas: 18</p>
                      <p className="text-sm text-blue-800">Autos agregados: 5</p>
                    </div>
                  </div>

                  <div className="p-6 bg-emerald-50 rounded-lg">
                    <div className="flex items-center gap-3 mb-4">
                      <Settings className="h-8 w-8 text-emerald-600" />
                      <h3 className="font-semibold text-emerald-900">Estado del Sistema</h3>
                    </div>
                    <div className="space-y-2">
                      <p className="text-sm text-emerald-800">Base de datos: Operativa</p>
                      <p className="text-sm text-emerald-800">API: Funcionando</p>
                      <p className="text-sm text-emerald-800">Última actualización: Hoy</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
