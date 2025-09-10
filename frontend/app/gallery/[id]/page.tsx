"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Search, Plus, Calendar, User, Car } from "lucide-react"
import { useAuth } from "@/contexts/auth-context"
import Link from "next/link"

interface GalleryEntry {
  galeria_id: number
  usuario_id: number
  titulo: string
  descripcion: string
  marca: string
  modelo: string
  año: number
  imagen_url: string
  modificaciones: string
  estado: string
  fecha_creacion: string
  nombre_usuario: string
  nombre: string
  apellido: string
}

export default function GalleryPage() {
  const { user } = useAuth()
  const [entries, setEntries] = useState<GalleryEntry[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [page, setPage] = useState(1)

  useEffect(() => {
    fetchGalleryEntries()
  }, [page, searchTerm])

  const fetchGalleryEntries = async () => {
    try {
      setLoading(true)
      const params = new URLSearchParams({
        page: page.toString(),
        limit: "12",
      })

      if (searchTerm) {
        params.append("search", searchTerm)
      } else {
        params.append("estado", "aprobada")
      }

      const response = await fetch(`/api/gallery?${params}`)
      if (response.ok) {
        const data = await response.json()
        setEntries(data.entries || [])
      }
    } catch (error) {
      console.error("Error fetching gallery entries:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    setPage(1)
    fetchGalleryEntries()
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-slate-900 mb-4">Galería de Usuarios</h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto mb-6">
            Descubre los increíbles automóviles de nuestra comunidad
          </p>

          {user && (
            <Link href="/gallery/upload">
              <Button className="bg-emerald-600 hover:bg-emerald-700">
                <Plus className="h-4 w-4 mr-2" />
                Subir mi Auto
              </Button>
            </Link>
          )}
        </div>

        {/* Search */}
        <Card className="mb-8">
          <CardContent className="pt-6">
            <form onSubmit={handleSearch} className="flex gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-4 w-4" />
                <Input
                  placeholder="Buscar por marca, modelo o título..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Button type="submit">Buscar</Button>
            </form>
          </CardContent>
        </Card>

        {/* Gallery Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {Array.from({ length: 8 }).map((_, i) => (
              <GalleryCardSkeleton key={i} />
            ))}
          </div>
        ) : entries.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {entries.map((entry) => (
              <GalleryCard key={entry.galeria_id} entry={entry} />
            ))}
          </div>
        ) : (
          <Card>
            <CardContent className="text-center py-12">
              <Car className="h-16 w-16 mx-auto mb-4 text-slate-400" />
              <h3 className="text-xl font-semibold text-slate-600 mb-2">No se encontraron vehículos</h3>
              <p className="text-slate-500">
                {searchTerm ? "Intenta con otros términos de búsqueda" : "Sé el primero en compartir tu auto"}
              </p>
            </CardContent>
          </Card>
        )}

        {/* Pagination */}
        {entries.length === 12 && (
          <div className="flex justify-center mt-8">
            <Button variant="outline" onClick={() => setPage((p) => p + 1)}>
              Cargar más
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}

function GalleryCard({ entry }: { entry: GalleryEntry }) {
  return (
    <Link href={`/gallery/${entry.galeria_id}`}>
      <Card className="group hover:shadow-lg transition-all duration-300 cursor-pointer">
        <div className="aspect-video overflow-hidden rounded-t-lg">
          <img
            src={entry.imagen_url || "/placeholder.svg?height=200&width=300"}
            alt={entry.titulo}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
        <CardContent className="p-4">
          <h3 className="font-semibold text-lg mb-2 line-clamp-1">{entry.titulo}</h3>

          <div className="flex items-center gap-2 mb-2">
            <Badge variant="secondary" className="text-xs">
              {entry.marca} {entry.modelo}
            </Badge>
            <Badge variant="outline" className="text-xs">
              {entry.año}
            </Badge>
          </div>

          <p className="text-sm text-slate-600 mb-3 line-clamp-2">{entry.descripcion}</p>

          <div className="flex items-center justify-between text-xs text-slate-500">
            <div className="flex items-center gap-1">
              <User className="h-3 w-3" />
              <span>{entry.nombre_usuario}</span>
            </div>
            <div className="flex items-center gap-1">
              <Calendar className="h-3 w-3" />
              <span>{new Date(entry.fecha_creacion).toLocaleDateString()}</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}

function GalleryCardSkeleton() {
  return (
    <Card>
      <div className="aspect-video bg-slate-200 animate-pulse rounded-t-lg" />
      <CardContent className="p-4">
        <div className="h-6 bg-slate-200 animate-pulse rounded mb-2" />
        <div className="flex gap-2 mb-2">
          <div className="h-5 w-16 bg-slate-200 animate-pulse rounded" />
          <div className="h-5 w-12 bg-slate-200 animate-pulse rounded" />
        </div>
        <div className="h-4 bg-slate-200 animate-pulse rounded mb-1" />
        <div className="h-4 bg-slate-200 animate-pulse rounded w-3/4 mb-3" />
        <div className="flex justify-between">
          <div className="h-3 w-20 bg-slate-200 animate-pulse rounded" />
          <div className="h-3 w-16 bg-slate-200 animate-pulse rounded" />
        </div>
      </CardContent>
    </Card>
  )
}
