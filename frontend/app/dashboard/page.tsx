"use client"

import { useState, useEffect } from "react"
import { AdvisoryCard } from "@/components/advisory/advisory-card"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { MessageSquare, Clock, CheckCircle, Plus, User } from "lucide-react"
import { useAuth } from "@/contexts/auth-context"
import Link from "next/link"

interface Advisory {
  asesoria_id: number
  asunto: string
  mensaje: string
  respuesta?: string
  estado: "pendiente" | "respondida"
  fecha_creacion: string
  fecha_actualizacion?: string
  marca?: string
  modelo?: string
  año?: number
}

export default function DashboardPage() {
  const [advisories, setAdvisories] = useState<Advisory[]>([])
  const [loading, setLoading] = useState(true)
  const { user } = useAuth()

  useEffect(() => {
    const fetchAdvisories = async () => {
      if (!user) return

      try {
        const response = await fetch(`/api/advisory?userId=${user.usuario_id}`, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("auth_token")}`,
          },
        })

        if (response.ok) {
          const data = await response.json()
          setAdvisories(data.advisories || [])
        }
      } catch (error) {
        console.error("Error fetching advisories:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchAdvisories()
  }, [user])

  if (!user) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardContent className="pt-6">
            <div className="text-center">
              <User className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">Acceso requerido</h3>
              <p className="text-muted-foreground mb-4">Inicia sesión para ver tu dashboard</p>
              <Button asChild>
                <Link href="/login">Iniciar Sesión</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  const pendingAdvisories = advisories.filter((a) => a.estado === "pendiente")
  const answeredAdvisories = advisories.filter((a) => a.estado === "respondida")

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary/10 to-accent/10 py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold text-primary mb-2">Bienvenido, {user.nombre || user.nombre_usuario}</h1>
              <p className="text-xl text-muted-foreground">Gestiona tus asesorías y consultas</p>
            </div>
            <Button asChild size="lg">
              <Link href="/advisory">
                <Plus className="w-4 h-4 mr-2" />
                Nueva Asesoría
              </Link>
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total de Asesorías</CardTitle>
              <MessageSquare className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{advisories.length}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Pendientes</CardTitle>
              <Clock className="h-4 w-4 text-yellow-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-yellow-600">{pendingAdvisories.length}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Respondidas</CardTitle>
              <CheckCircle className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{answeredAdvisories.length}</div>
            </CardContent>
          </Card>
        </div>

        {/* Advisories Tabs */}
        <Tabs defaultValue="all" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="all">Todas ({advisories.length})</TabsTrigger>
            <TabsTrigger value="pending">Pendientes ({pendingAdvisories.length})</TabsTrigger>
            <TabsTrigger value="answered">Respondidas ({answeredAdvisories.length})</TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="space-y-4">
            {loading ? (
              <div className="grid gap-4">
                {Array.from({ length: 3 }).map((_, i) => (
                  <div key={i} className="animate-pulse">
                    <div className="h-32 bg-muted rounded-lg"></div>
                  </div>
                ))}
              </div>
            ) : advisories.length > 0 ? (
              <div className="grid gap-4">
                {advisories.map((advisory) => (
                  <AdvisoryCard key={advisory.asesoria_id} advisory={advisory} />
                ))}
              </div>
            ) : (
              <Card>
                <CardContent className="pt-6">
                  <div className="text-center">
                    <MessageSquare className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-lg font-semibold mb-2">No tienes asesorías</h3>
                    <p className="text-muted-foreground mb-4">Solicita tu primera asesoría personalizada</p>
                    <Button asChild>
                      <Link href="/advisory">Solicitar Asesoría</Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="pending" className="space-y-4">
            {pendingAdvisories.length > 0 ? (
              <div className="grid gap-4">
                {pendingAdvisories.map((advisory) => (
                  <AdvisoryCard key={advisory.asesoria_id} advisory={advisory} />
                ))}
              </div>
            ) : (
              <Card>
                <CardContent className="pt-6">
                  <div className="text-center">
                    <Clock className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-lg font-semibold mb-2">No hay asesorías pendientes</h3>
                    <p className="text-muted-foreground">Todas tus asesorías han sido respondidas</p>
                  </div>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="answered" className="space-y-4">
            {answeredAdvisories.length > 0 ? (
              <div className="grid gap-4">
                {answeredAdvisories.map((advisory) => (
                  <AdvisoryCard key={advisory.asesoria_id} advisory={advisory} />
                ))}
              </div>
            ) : (
              <Card>
                <CardContent className="pt-6">
                  <div className="text-center">
                    <CheckCircle className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-lg font-semibold mb-2">No hay asesorías respondidas</h3>
                    <p className="text-muted-foreground">Las respuestas aparecerán aquí una vez que sean contestadas</p>
                  </div>
                </CardContent>
              </Card>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
