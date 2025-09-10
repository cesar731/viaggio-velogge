"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { MessageSquare, Car, Clock, User, Reply } from "lucide-react"
import { formatDistanceToNow } from "date-fns"
import { es } from "date-fns/locale"

interface AdvisoryCardProps {
  advisory: {
    asesoria_id: number
    asunto: string
    mensaje: string
    respuesta?: string
    estado: "pendiente" | "respondida"
    fecha_creacion: string
    fecha_actualizacion?: string
    nombre?: string
    apellido?: string
    email?: string
    telefono?: string
    marca?: string
    modelo?: string
    año?: number
  }
  showUserInfo?: boolean
  onRespond?: (advisoryId: number) => void
}

export function AdvisoryCard({ advisory, showUserInfo = false, onRespond }: AdvisoryCardProps) {
  const getStatusColor = (estado: string) => {
    switch (estado) {
      case "pendiente":
        return "bg-yellow-100 text-yellow-800 border-yellow-200"
      case "respondida":
        return "bg-green-100 text-green-800 border-green-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const formatDate = (dateString: string) => {
    return formatDistanceToNow(new Date(dateString), {
      addSuffix: true,
      locale: es,
    })
  }

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <CardTitle className="text-lg font-semibold line-clamp-2 mb-2">{advisory.asunto}</CardTitle>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                <span>{formatDate(advisory.fecha_creacion)}</span>
              </div>
              {advisory.marca && advisory.modelo && (
                <div className="flex items-center gap-1">
                  <Car className="w-4 h-4" />
                  <span>
                    {advisory.marca} {advisory.modelo} {advisory.año}
                  </span>
                </div>
              )}
            </div>
          </div>
          <Badge className={getStatusColor(advisory.estado)}>
            {advisory.estado === "pendiente" ? "Pendiente" : "Respondida"}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {showUserInfo && (advisory.nombre || advisory.email) && (
          <div className="flex items-center gap-2 p-3 bg-muted/50 rounded-lg">
            <User className="w-4 h-4 text-muted-foreground" />
            <div className="text-sm">
              <div className="font-medium">
                {advisory.nombre} {advisory.apellido}
              </div>
              <div className="text-muted-foreground">
                {advisory.email}
                {advisory.telefono && ` • ${advisory.telefono}`}
              </div>
            </div>
          </div>
        )}

        <div>
          <h4 className="font-medium mb-2 flex items-center gap-2">
            <MessageSquare className="w-4 h-4" />
            Consulta
          </h4>
          <p className="text-muted-foreground text-sm leading-relaxed">{advisory.mensaje}</p>
        </div>

        {advisory.respuesta && (
          <div className="border-t pt-4">
            <h4 className="font-medium mb-2 flex items-center gap-2 text-primary">
              <Reply className="w-4 h-4" />
              Respuesta
            </h4>
            <p className="text-muted-foreground text-sm leading-relaxed">{advisory.respuesta}</p>
            {advisory.fecha_actualizacion && (
              <div className="text-xs text-muted-foreground mt-2">
                Respondida {formatDate(advisory.fecha_actualizacion)}
              </div>
            )}
          </div>
        )}

        {advisory.estado === "pendiente" && onRespond && (
          <div className="pt-2">
            <Button onClick={() => onRespond(advisory.asesoria_id)} variant="outline" size="sm" className="w-full">
              <Reply className="w-4 h-4 mr-2" />
              Responder
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
